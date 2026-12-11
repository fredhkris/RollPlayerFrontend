<template>
  <main class="rollplay-page game-room container-fluid px-3 px-lg-4 py-4 py-lg-5">
    <PageHeader :title="`Spilrum · ${gameName}`">
      <span id="dice-type" class="dice-type-badge rounded-pill px-3 py-1 gap-1">
        <span class="dice-type-label">Terningtype</span>
        <strong>{{ diceTypeLabel(sides) }}</strong>
      </span>
    </PageHeader>

    <div class="row g-3 g-lg-4 align-items-stretch">
      <aside class="col-12 col-md-3 col-lg-2">
        <ScoreBoard :players="playersWithScores" :title="gameEnd ? 'Slutstilling' : 'Point'" />
      </aside>

      <section class="col-12 col-md-6 col-lg-8 game-stage">
        <div class="roll-area">
          <DiceDisplay
            :player-rolls="latestRolls"
            :dice-count="diceCount"
            :error="error"
          />
          <template v-if="gameEnd">
            <GameEndPanel :result="gameEnd" />
            <p v-if="resultMessage" id="result-saved" class="result-saved mb-0" role="status">{{ resultMessage }}</p>
            <p v-if="rematchError" class="rematch-error mb-0" role="alert">{{ rematchError }}</p>
            <button class="btn rollplay-button new-game-button" type="button" :disabled="isCreatingRematch" @click="startRematch">
              {{ isCreatingRematch ? 'Opretter revanche...' : 'Spil igen' }}
            </button>
          </template>
          <template v-else>
            <RoundResultPanel :round="latestRound" />
            <TurnIndicator :player-number="currentPlayerNumber" />
            <button v-if="isCreator" id="end-game-button" class="btn end-game-button d-inline-flex align-items-center gap-2" type="button" @click="openEndGameDialog">
              <span class="end-game-icon" aria-hidden="true"></span>
              Afslut spil
            </button>
            <EndGameDialog
              v-if="isConfirmingEnd"
              :players="playersWithScores"
              :is-ending="isEndingGame"
              :error="endGameError"
              @confirm="endGame"
              @cancel="isConfirmingEnd = false"
            />
          </template>
        </div>
      </section>

      <aside class="col-12 col-md-3 col-lg-2">
        <RollHistory :rolls="rolls" />
      </aside>
    </div>

    <footer class="game-details d-flex align-items-center gap-2 mt-4 px-1 small">
      <span class="status-dot" aria-hidden="true"></span>
      {{ gameEnd ? 'Spillet er afsluttet' : 'Spillet er i gang' }}
      <span class="ms-auto">Spil-ID: {{ gameId }}</span>
    </footer>
  </main>
</template>

<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue';
import { useRouter } from 'vue-router';
import DiceDisplay from '../components/dice/DiceDisplay.vue';
import EndGameDialog from '../components/game/EndGameDialog.vue';
import GameEndPanel from '../components/game/GameEndPanel.vue';
import RollHistory from '../components/game/RollHistory.vue';
import RoundResultPanel from '../components/game/RoundResultPanel.vue';
import ScoreBoard from '../components/game/ScoreBoard.vue';
import TurnIndicator from '../components/game/TurnIndicator.vue';
import PageHeader from '../components/layout/PageHeader.vue';
import {
  DEFAULT_DICE_SIDES,
  diceTypeLabel,
  gameEndResult,
  latestRollsByPlayer,
  latestRoundResult,
  scoresFromRolls,
} from '../game/rolls.js';
import { playWinnerJingle } from '../game/jingle.js';
import { useDiceRolls } from '../game/useDiceRolls.js';
import { providePlayerNames } from '../game/playerNames.js';
import { ApiError } from '../api/client.js';
import { createGame, getGame, stopGame } from '../api/diceGames.js';
import { saveGameResult } from '../api/history.js';
import { useSession } from '../auth/useSession.js';
import { gameRoomLocation } from '../router/gameRoomLocation.js';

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
const { isLoggedIn, token, username } = useSession();
const resultMessage = ref('');
const gameName = 'Standardspil';
const gamePlayers = ref([]);
const stoppedAt = ref(null);
const isConfirmingEnd = ref(false);
const isEndingGame = ref(false);
const endGameError = ref('');
const GAME_POLL_INTERVAL_MS = 2000;
let gameTimer;

const players = computed(() =>
  gamePlayers.value.length > 0
    ? gamePlayers.value.map((user, index) => ({ number: index + 1, id: user.id, name: user.username, score: 0 }))
    : [{ number: 1, score: 0 }, { number: 2, score: 0 }],
);
providePlayerNames(players);

const isCreator = computed(() => isLoggedIn.value && gamePlayers.value[0]?.username === username.value);

async function loadGame() {
  try {
    const game = await getGame(props.gameId);
    gamePlayers.value = game.players ?? [];
    stoppedAt.value = game.stoppedAt ?? null;
  } catch (e) {
    console.error('Kunne ikke hente spillet.', e);
  }
}

function stopGamePolling() {
  if (gameTimer !== undefined) {
    clearInterval(gameTimer);
    gameTimer = undefined;
  }
}

onMounted(async () => {
  await loadGame();
  if (!gameEnd.value) {
    gameTimer = setInterval(loadGame, GAME_POLL_INTERVAL_MS);
  }
});
onUnmounted(stopGamePolling);

const { rolls, currentPlayerNumber, error, stopPolling } = useDiceRolls(
  props.gameId,
  () => players.value.length,
  props.diceCount,
  props.sides,
);
const limit = props.endCondition === 'round-limit' ? props.roundLimit : props.targetScore;
const playersWithScores = computed(() => scoresFromRolls(rolls.value, players.value, props.diceCount));
const latestRound = computed(() => latestRoundResult(rolls.value, props.diceCount, players.value));
const latestRolls = computed(() => latestRollsByPlayer(rolls.value, players.value, props.diceCount));
const gameEnd = computed(() => gameEndResult(rolls.value, players.value, {
  endCondition: props.endCondition,
  limit,
  diceCount: props.diceCount,
  stopped: stoppedAt.value !== null,
}));
let hasPlayedJingle = false;
let savingResult = null;

function saveResultOnce(result) {
  savingResult ??= saveResult(result);
  return savingResult;
}

function openEndGameDialog() {
  endGameError.value = '';
  isConfirmingEnd.value = true;
}

async function endGame() {
  if (isEndingGame.value) {
    return;
  }

  isEndingGame.value = true;
  endGameError.value = '';

  try {
    stoppedAt.value = (await stopGame(props.gameId, token.value)).stoppedAt;
  } catch (e) {
    if (e instanceof ApiError && e.status === 409) {
      await loadGame();
    } else {
      endGameError.value = e instanceof ApiError && e.status === 401
        ? 'Log ind igen for at afslutte spillet.'
        : 'Spillet kunne ikke afsluttes. Prøv igen.';
      isEndingGame.value = false;
      return;
    }
  }

  await nextTick();
  if (gameEnd.value) {
    await saveResultOnce(gameEnd.value);
  }
  await router.push({ name: 'home' });
}

async function saveResult(result) {
  const isPlayer = gamePlayers.value.some((player) => player.username === username.value);
  if (!isLoggedIn.value || !isPlayer) {
    return;
  }

  const scores = result.scores.map((player) => ({ playerNumber: player.number, score: player.score }));
  try {
    await saveGameResult(props.gameId, scores, token.value);
    resultMessage.value = 'Resultatet er gemt i din spilhistorik.';
  } catch (e) {
    if (e instanceof ApiError && e.status === 409) {
      resultMessage.value = 'Resultatet er gemt i din spilhistorik.';
    } else {
      console.error('Kunne ikke gemme resultatet.', e);
      resultMessage.value = 'Resultatet kunne ikke gemmes i spilhistorikken.';
    }
  }
}

async function startRematch() {
  if (isCreatingRematch.value) {
    return;
  }

  isCreatingRematch.value = true;
  rematchError.value = '';

  try {
    const { diceCount, sides, endCondition } = props;
    const playerIds = players.value.map((player) => player.id).filter((id) => id !== undefined);
    const game = await createGame({ diceCount, sides, playerIds }, token.value);

    await router.push(gameRoomLocation(game.id, { endCondition, limit, diceCount, sides }));
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) {
      rematchError.value = 'Log ind for at starte en revanche.';
    } else {
      rematchError.value = error instanceof ApiError && error.status === 400 && error.detail ? error.detail : error.message;
    }
  } finally {
    isCreatingRematch.value = false;
  }
}

watch(gameEnd, (result) => {
  if (!result) {
    return;
  }

  stopPolling();
  stopGamePolling();
  saveResultOnce(result);

  if (!hasPlayedJingle) {
    hasPlayedJingle = true;
    playWinnerJingle().catch((audioError) => {
      console.error('Kunne ikke afspille vinderjingle.', audioError);
    });
  }
});
</script>

<style scoped>
.game-room {
  min-height: 100vh;
}

.dice-type-badge {
  display: inline-flex;
  align-items: center;
  border: 1px solid rgba(116, 165, 124, 0.3);
  background: #1b2a20;
  color: #b6d1bc;
  font-size: 0.8rem;
}

.dice-type-label {
  color: #aeb9af;
}

.game-stage {
  min-height: 24rem;
  border: 1px solid var(--rp-border);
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

.new-game-button {
  padding-inline: 1.25rem;
}

.new-game-button:disabled {
  cursor: wait;
}

.result-saved {
  color: var(--rp-muted);
  font-size: 0.9rem;
  text-align: center;
}

.end-game-button {
  padding: 0.5rem 1rem;
  border: 1px solid rgba(255, 135, 147, 0.32);
  border-radius: 0.75rem;
  background: rgba(56, 33, 45, 0.55);
  color: #ffc2c9;
  font-size: 0.88rem;
  font-weight: 600;
  transition: transform 160ms ease, background 160ms ease, border-color 160ms ease;
}

.end-game-button:hover,
.end-game-button:focus-visible {
  border-color: var(--rp-error);
  background: rgba(86, 40, 52, 0.75);
  color: #fff;
  transform: translateY(-2px);
}

.end-game-button:focus-visible {
  box-shadow: 0 0 0 0.2rem rgba(255, 135, 147, 0.22);
}

.end-game-icon {
  width: 0.6rem;
  height: 0.6rem;
  border-radius: 0.15rem;
  background: currentColor;
}

.rematch-error {
  color: var(--rp-error);
  text-align: center;
}

.game-details {
  padding-bottom: 0.5rem;
  color: var(--rp-muted);
}

.status-dot {
  width: 0.5rem;
  height: 0.5rem;
  border-radius: 50%;
  background-color: #17a873;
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
