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
            <p v-if="rematchError" class="rematch-error mb-0" role="alert">{{ rematchError }}</p>
            <button class="btn rollplay-button new-game-button" type="button" :disabled="isCreatingRematch" @click="startRematch">
              {{ isCreatingRematch ? 'Opretter revanche...' : 'Spil igen' }}
            </button>
          </template>
          <template v-else>
            <RoundResultPanel :round="latestRound" />
            <TurnIndicator :player-number="currentPlayerNumber" />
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
import { computed, ref, watch } from 'vue';
import { useRouter } from 'vue-router';
import DiceDisplay from '../dice/DiceDisplay.vue';
import GameEndPanel from './GameEndPanel.vue';
import RollHistory from './RollHistory.vue';
import RoundResultPanel from './RoundResultPanel.vue';
import ScoreBoard from './ScoreBoard.vue';
import TurnIndicator from './TurnIndicator.vue';
import PageHeader from '../layout/PageHeader.vue';
import {
  diceTypeLabel,
  gameEndResult,
  latestRollsByPlayer,
  latestRoundResult,
  scoresFromRolls,
} from '../../game/rolls.js';
import { playWinnerJingle } from '../../game/jingle.js';
import { useDiceRolls } from '../../game/useDiceRolls.js';
import { createGame } from '../../api/diceGames.js';

const props = defineProps({
  gameId: { type: Number, required: true },
  endCondition: { type: String, required: true },
  limit: { type: Number, required: true },
  diceCount: { type: Number, required: true },
  sides: { type: Number, required: true },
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
const latestRound = computed(() => latestRoundResult(rolls.value, props.diceCount, players));
const latestRolls = computed(() => latestRollsByPlayer(rolls.value, players, props.diceCount));
const gameEnd = computed(() => gameEndResult(rolls.value, players, {
  endCondition: props.endCondition,
  limit: props.limit,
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
    const { endCondition, limit, diceCount, sides } = props;
    const game = await createGame({ endCondition, limit, diceCount, sides });

    await router.push({ name: 'game-room', params: { gameId: game.id } });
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
