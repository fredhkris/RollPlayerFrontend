<template>
  <main class="container-fluid game-room px-3 px-lg-4 py-4 py-lg-5">
    <header class="game-header d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-3 mb-4 mb-lg-5">
      <div class="d-flex align-items-center gap-3">
        <RouterLink
          class="game-home-link d-inline-flex align-items-center justify-content-center"
          to="/"
          aria-label="Til forsiden"
        >
          <span class="game-mark d-inline-flex align-items-center justify-content-center rounded-4" aria-hidden="true">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
              <rect x="3.8" y="3.8" width="16.4" height="16.4" rx="1.4" fill="currentColor"/>
              <circle cx="8" cy="8" r="1.25" fill="#285b3e"/>
              <circle cx="16" cy="8" r="1.25" fill="#285b3e"/>
              <circle cx="12" cy="12" r="1.25" fill="#285b3e"/>
              <circle cx="8" cy="16" r="1.25" fill="#285b3e"/>
              <circle cx="16" cy="16" r="1.25" fill="#285b3e"/>
            </svg>
          </span>
        </RouterLink>
        <div>
          <p class="eyebrow text-uppercase fw-semibold mb-2">RollPlay · Terningespil</p>
          <h1 class="h2 fw-bold mb-0">Spilrum · {{ gameName }}</h1>
        </div>
      </div>
      <div class="game-meta d-flex flex-wrap align-items-center gap-3">
        <span id="dice-type" class="meta-badge game-badge rounded-pill px-3 py-1 gap-1">
          <span class="theme-muted">Terningtype</span>
          <strong>{{ diceTypeLabel(sides) }}</strong>
        </span>
        <RouterLink class="home-link d-inline-flex align-items-center gap-2" to="/">
          <svg width="17" height="17" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M 14 8 H 3 M 7 4 L 3 8 L 7 12" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          Tilbage til forsiden
        </RouterLink>
      </div>
    </header>

    <div class="row g-3 g-lg-4 align-items-stretch">
      <aside class="col-12 col-md-3 col-lg-2">
        <ScoreBoard :players="playersWithScores" :title="gameEnd ? 'Slutstilling' : 'Point'" />
      </aside>

      <section class="col-12 col-md-6 col-lg-8 game-stage">
        <div class="roll-area">
          <DiceDisplay
            :player-rolls="latestRollsByPlayer"
            :dice-count="diceCount"
            :error="error"
          />
          <section v-if="gameEnd" class="game-end-panel" role="status" aria-live="polite">
            <p class="round-result-label text-uppercase fw-semibold mb-2">Spillet er slut</p>
            <h2 v-if="gameEnd.winnerPlayerNumber !== null" class="game-end-title">
              {{ playerLabel(gameEnd.winnerPlayerNumber) }} vinder!
            </h2>
            <h2 v-else class="game-end-title">Spillet endte uafgjort</h2>
            <p class="game-end-summary mb-0">
              Spillet sluttede efter {{ gameEnd.roundsPlayed }}
              {{ gameEnd.roundsPlayed === 1 ? 'runde' : 'runder' }}.
            </p>
          </section>
          <section v-else class="round-winner-panel" role="status" aria-live="polite">
            <p class="round-result-label text-uppercase fw-semibold mb-2">Seneste runde</p>
            <div
              v-if="latestRound?.winnerPlayerNumber !== null && latestRound"
              class="winner-announcement d-flex align-items-center gap-3"
              :class="`winner-player-${latestRound.winnerPlayerNumber}`"
            >
              <span class="winner-color-indicator rounded-circle" aria-hidden="true"></span>
              <div>
                <p class="winner-name mb-1">
                  {{ playerLabel(latestRound.winnerPlayerNumber) }} vandt runde {{ latestRound.number }}
                </p>
                <p class="winner-points mb-0">{{ latestRound.points }} point tildelt</p>
              </div>
            </div>
            <p v-else-if="latestRound?.isTie" class="round-tie mb-0">
              Runde {{ latestRound.number }} er uafgjort · Ingen point
            </p>
            <p v-else class="round-waiting mb-0">
              Resultatet vises, når alle terninger i runden er kastet.
            </p>
          </section>
          <TurnIndicator v-if="!gameEnd" :player-number="currentPlayerNumber" />
          <template v-else>
            <p v-if="rematchError" class="rematch-error mb-0" role="alert">
              {{ rematchError }}
            </p>
            <button
              class="new-game-button btn"
              type="button"
              :disabled="isCreatingRematch"
              @click="startRematch"
            >
              {{ isCreatingRematch ? 'Opretter revanche...' : 'Spil igen' }}
            </button>
          </template>
        </div>
      </section>

      <aside class="col-12 col-md-3 col-lg-2">
        <RollHistory :rolls="rolls" />
      </aside>
    </div>

    <footer class="game-details d-flex align-items-center gap-2 mt-4 px-1 theme-muted small">
      <span class="status-dot" aria-hidden="true"></span>
      {{ gameEnd ? 'Spillet er afsluttet' : 'Spillet er i gang' }}
      <span class="ms-auto">Spil-ID: {{ gameId }}</span>
    </footer>
  </main>
</template>

<script setup>
import { computed, ref, watch } from 'vue';
import { useRouter } from 'vue-router';
import DiceDisplay from '../components/dice/DiceDisplay.vue';
import RollHistory from '../components/game/RollHistory.vue';
import ScoreBoard from '../components/game/ScoreBoard.vue';
import TurnIndicator from '../components/game/TurnIndicator.vue';
import {
  DEFAULT_DICE_SIDES,
  diceTypeLabel,
  gameEndResult,
  latestRoundResult,
  playerLabel,
  scoresFromRolls,
} from '../game/rolls.js';
import { playWinnerJingle } from '../game/jingle.js';
import { useDiceRolls } from '../game/useDiceRolls.js';
import { createGame } from '../api/diceGames.js';

const props = defineProps({
  gameId: { type: Number, required: true },
  endCondition: { type: String, default: 'target-score' },
  targetScore: { type: Number, default: 50 },
  roundLimit: { type: Number, default: 10 },
  diceCount: { type: Number, default: 1 },
  sides: { type: Number, default: DEFAULT_DICE_SIDES },
});

const router = useRouter();
const isCreatingRematch = ref(false);
const rematchError = ref('');
const gameName = 'Standardspil';
const players = [
  { number: 1, score: 0 },
  { number: 2, score: 0 },
];

const { rolls, currentPlayerNumber, error, stopPolling } = useDiceRolls(
  props.gameId,
  players.length,
  props.diceCount,
  props.sides,
);
const playersWithScores = computed(() => scoresFromRolls(rolls.value, players, props.diceCount));
const latestRound = computed(() =>
  latestRoundResult(rolls.value, props.diceCount, players),
);
const gameEnd = computed(() => gameEndResult(rolls.value, players, {
  endCondition: props.endCondition,
  limit: props.endCondition === 'round-limit' ? props.roundLimit : props.targetScore,
  diceCount: props.diceCount,
}));
let hasPlayedJingle = false;

async function startRematch() {
  if (isCreatingRematch.value) {
    return;
  }

  isCreatingRematch.value = true;
  rematchError.value = '';

  try {
    const game = await createGame({
      players: [],
      numberOfDice: Array.from({ length: props.diceCount }, () => ({ sides: props.sides })),
      currentplayerId: 0,
      createdAt: new Date().toISOString(),
    });
    const query = props.endCondition === 'round-limit'
      ? {
          endCondition: props.endCondition,
          roundLimit: String(props.roundLimit),
          diceCount: String(props.diceCount),
          sides: String(props.sides),
        }
      : {
          endCondition: props.endCondition,
          targetScore: String(props.targetScore),
          diceCount: String(props.diceCount),
          sides: String(props.sides),
        };

    await router.push({ name: 'game-room', params: { gameId: game.id }, query });
  } catch (error) {
    rematchError.value = error.message;
  } finally {
    isCreatingRematch.value = false;
  }
}

watch(gameEnd, (result) => {
  if (!result) {
    return;
  }

  stopPolling();
  if (!hasPlayedJingle) {
    hasPlayedJingle = true;
    playWinnerJingle().catch((audioError) => {
      console.error('Kunne ikke afspille vinderjingle.', audioError);
    });
  }
});

const latestRollsByPlayer = computed(() => {
  const rollsPerRound = props.diceCount * players.length;
  const currentRoundStart = Math.floor(
    Math.max(rolls.value.length - 1, 0) / rollsPerRound,
  ) * rollsPerRound;
  const currentRoundRolls = rolls.value.slice(currentRoundStart);
  const latestByPlayer = new Map();

  for (const roll of currentRoundRolls) {
    const playerRolls = latestByPlayer.get(roll.playerNumber) ?? [];
    playerRolls.push(roll);
    latestByPlayer.set(roll.playerNumber, playerRolls);
  }

  return players.map((player) => ({
    playerNumber: player.number,
    dice: (latestByPlayer.get(player.number) ?? []).slice(-props.diceCount),
  }));
});
</script>

<style scoped>
.game-room {
  min-height: 100vh;
  background:
    radial-gradient(ellipse at 12% 0, rgba(255, 193, 7, 0.1), transparent 28rem),
    radial-gradient(ellipse at 88% 8%, rgba(71, 126, 84, 0.18), transparent 32rem),
    radial-gradient(ellipse at 50% 85%, rgba(13, 202, 240, 0.08), transparent 35rem),
    #101713;
  color: #f0f4ef;
}

.game-header {
  max-width: 100rem;
  margin-right: auto;
  margin-left: auto;
}

.game-home-link {
  color: inherit;
  text-decoration: none;
}

.game-home-link:focus-visible {
  border-radius: 0.75rem;
  outline: 2px solid #a8c8ad;
  outline-offset: 0.35rem;
}

.eyebrow {
  color: #a8c8ad;
  font-size: 0.72rem;
  letter-spacing: 0.12em;
}

.theme-muted {
  color: #a6b1a7;
}

.meta-badge .theme-muted {
  color: #aeb9af;
}

.game-mark {
  width: 3.5rem;
  height: 3.5rem;
  flex: 0 0 auto;
  background: linear-gradient(145deg, #4f8d63, #326347);
  box-shadow: 0 0.65rem 1.3rem rgba(48, 101, 63, 0.28);
  color: #fff;
  transform: rotate(-5deg);
}

.game-mark svg {
  transform: rotate(5deg);
}

.meta-badge {
  display: inline-flex;
  align-items: center;
  border: 1px solid transparent;
  font-size: 0.8rem;
}

.game-badge {
  border-color: rgba(116, 165, 124, 0.3);
  background: #1b2a20;
  color: #b6d1bc;
}

.game-stage {
  min-height: 24rem;
  border: 1px solid rgba(132, 174, 139, 0.16);
  border-radius: 1.25rem;
  background: linear-gradient(145deg, rgba(29, 39, 31, 0.96), rgba(22, 30, 24, 0.96));
  box-shadow: 0 0.9rem 2.2rem rgba(0, 0, 0, 0.22);
}

.roll-area {
  display: flex;
  height: 100%;
  min-height: 24rem;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2rem;
  padding: 2rem 1rem;
}

.round-winner-panel {
  width: min(100%, 25rem);
  padding: 0.9rem 1rem;
  border: 1px solid rgba(132, 174, 139, 0.2);
  border-radius: 1rem;
  background: linear-gradient(145deg, rgba(33, 48, 36, 0.96), rgba(25, 37, 28, 0.96));
  box-shadow: 0 0.6rem 1.5rem rgba(0, 0, 0, 0.18);
}

.game-end-panel {
  width: min(100%, 30rem);
  padding: 1.25rem;
  border: 1px solid rgba(255, 211, 107, 0.45);
  border-radius: 1rem;
  background: linear-gradient(145deg, rgba(62, 49, 25, 0.98), rgba(43, 36, 24, 0.98));
  box-shadow: 0 0.8rem 2rem rgba(0, 0, 0, 0.3);
  text-align: center;
}

.game-end-title {
  margin-bottom: 0.65rem;
  color: #ffd36b;
  font-size: 1.35rem;
  font-weight: 800;
}

.game-end-summary {
  color: #e4e6d9;
  font-size: 0.9rem;
}

.home-link {
  color: #a8c8ad;
  font-weight: 600;
  text-decoration: none;
  transition: color 160ms ease, transform 160ms ease;
}

.home-link:hover,
.home-link:focus-visible {
  color: #dce9de;
  transform: translateX(-2px);
}

.new-game-button {
  padding: 0.75rem 1.25rem;
  border: 1px solid #6f9c78;
  border-radius: 0.75rem;
  background: linear-gradient(110deg, #34734d, #285b3e);
  box-shadow: 0 0.5rem 1.25rem rgba(38, 91, 56, 0.24);
  color: #fff;
  font-weight: 600;
  text-decoration: none;
  transition: transform 160ms ease, box-shadow 160ms ease;
}

.new-game-button:hover:not(:disabled),
.new-game-button:focus-visible:not(:disabled) {
  border-color: #a8c8ad;
  background: linear-gradient(110deg, #40845a, #306b47);
  box-shadow: 0 0.75rem 1.5rem rgba(38, 91, 56, 0.32);
  color: #fff;
  transform: translateY(-2px);
}

.new-game-button:disabled {
  cursor: wait;
  opacity: 0.7;
}

.rematch-error {
  color: #ff8793;
  text-align: center;
}

.round-result-label {
  color: #a6b1a7;
  font-size: 0.66rem;
  letter-spacing: 0.1em;
}

.winner-color-indicator {
  width: 0.9rem;
  height: 0.9rem;
  flex: 0 0 auto;
}

.winner-player-1 .winner-color-indicator {
  background: #ff9caf;
  box-shadow: 0 0 0 0.25rem rgba(255, 156, 175, 0.14);
}

.winner-player-2 .winner-color-indicator {
  background: #a9c7ff;
  box-shadow: 0 0 0 0.25rem rgba(169, 199, 255, 0.14);
}

.winner-name {
  color: #f0f4ef;
  font-weight: 700;
}

.winner-points {
  color: #a8c8ad;
  font-size: 0.82rem;
}

.round-tie {
  color: #ffd36b;
  font-weight: 600;
}

.round-waiting {
  color: #a6b1a7;
  font-size: 0.85rem;
}

.game-details {
  padding-bottom: 0.5rem;
}

.status-dot {
  width: 0.5rem;
  height: 0.5rem;
  border-radius: 50%;
  background-color: #17a873;
  box-shadow: 0 0 0 0.2rem rgba(23, 168, 115, 0.15);
}

@media (max-width: 767.98px) {
  .game-stage {
    order: -1;
    min-height: 19rem;
  }

  .roll-area {
    min-height: 19rem;
    padding: 1.5rem 1rem;
  }
}
</style>
