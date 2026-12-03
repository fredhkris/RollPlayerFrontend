<template>
  <main class="container-fluid game-room px-3 px-lg-4 py-4 py-lg-5">
    <header class="game-header d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-3 mb-4 mb-lg-5">
      <div class="d-flex align-items-center gap-3">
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
        <div>
          <p class="eyebrow text-uppercase fw-semibold mb-2">RollPlay · Terningespil</p>
          <h1 class="h2 fw-bold mb-0">Spilrum</h1>
        </div>
      </div>
      <div class="game-meta d-flex flex-wrap gap-2">
        <span class="meta-badge game-badge badge rounded-pill px-3 py-2">
          <svg class="me-2" width="15" height="15" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <rect x="1.5" y="1.5" width="13" height="13" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.5"/>
            <circle cx="5" cy="5" r="0.9"/>
            <circle cx="8" cy="8" r="0.9"/>
            <circle cx="11" cy="11" r="0.9"/>
          </svg>
          <span class="theme-muted fw-normal">Spil:</span> {{ gameName }}
        </span>
        <span class="meta-badge turn-badge badge rounded-pill px-3 py-2">
          <svg class="me-2" width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path
              d="M 13.5 5 A 5.5 5.5 0 1 0 13.5 11"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
            />
            <path
              d="M 11.5 2.5 L 14 4.5 L 11.5 6.5"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
          <span class="theme-muted fw-normal">Tur:</span> {{ rolls.length + 1 }}
        </span>
      </div>
    </header>

    <div class="row g-3 g-lg-4 align-items-stretch">
      <aside class="col-12 col-md-3 col-lg-2">
        <ScoreBoard :players="playersWithScores" />
      </aside>

      <section class="col-12 col-md-6 col-lg-8 game-stage">
        <div class="roll-area">
          <DiceDisplay
            :player-rolls="latestRollsByPlayer"
            :error="error"
          />
          <section class="round-winner-panel" role="status" aria-live="polite">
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
              Resultatet vises, når begge spillere har kastet.
            </p>
          </section>
          <TurnIndicator :player-number="currentPlayerNumber" />
        </div>
      </section>

      <aside class="col-12 col-md-3 col-lg-2">
        <RollHistory :rolls="rolls" />
      </aside>
    </div>

    <footer class="game-details d-flex align-items-center gap-2 mt-4 px-1 theme-muted small">
      <span class="status-dot" aria-hidden="true"></span>
      Spillet er i gang
    </footer>
  </main>
</template>

<script setup>
import { computed } from 'vue';
import DiceDisplay from '../components/dice/DiceDisplay.vue';
import RollHistory from '../components/game/RollHistory.vue';
import ScoreBoard from '../components/game/ScoreBoard.vue';
import TurnIndicator from '../components/game/TurnIndicator.vue';
import { latestRoundResult, playerLabel, scoresFromRolls } from '../game/rolls.js';
import { useDiceRolls } from '../game/useDiceRolls.js';

const props = defineProps({
  gameId: { type: Number, required: true },
});

const gameName = 'Standardspil';
const players = [
  { number: 1, score: 0 },
  { number: 2, score: 0 },
];

const { rolls, currentPlayerNumber, error } = useDiceRolls(
  props.gameId,
  players.length,
);
const playersWithScores = computed(() => scoresFromRolls(rolls.value, players));
const latestRound = computed(() => latestRoundResult(rolls.value));
const latestRollsByPlayer = computed(() => {
  const latestByPlayer = new Map();

  for (const roll of rolls.value) {
    latestByPlayer.set(roll.playerNumber, roll);
  }

  return players.map((player) => ({
    playerNumber: player.number,
    roll: latestByPlayer.get(player.number) ?? null,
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

.turn-badge {
  border-color: rgba(255, 193, 7, 0.28);
  background: #332919;
  color: #ffd36b;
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
