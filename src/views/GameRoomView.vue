<template>
  <main class="container-fluid game-room py-3 py-md-4">
    <div class="row g-3 g-lg-4 align-items-stretch">
      <aside class="col-12 col-md-3 col-lg-2">
        <ScoreBoard :players="players" />
      </aside>

      <section class="col-12 col-md-6 col-lg-8 game-stage">
        <div class="roll-area">
          <DiceDisplay
            :value="latestRoll?.value ?? null"
            :player-number="currentPlayerNumber"
            :error="error"
          />
          <TurnIndicator :player-number="currentPlayerNumber" />
        </div>
      </section>

      <aside class="col-12 col-md-3 col-lg-2">
        <RollHistory :rolls="rolls" />
      </aside>
    </div>

    <footer class="game-details mt-4 px-2">
      <p class="mb-3">Du spiller: {{ gameName }}</p>
      <p class="mb-0">Tur nr.: {{ rolls.length + 1 }}</p>
    </footer>
  </main>
</template>

<script setup>
import DiceDisplay from '../components/dice/DiceDisplay.vue';
import RollHistory from '../components/game/RollHistory.vue';
import ScoreBoard from '../components/game/ScoreBoard.vue';
import TurnIndicator from '../components/game/TurnIndicator.vue';
import { useDiceRolls } from '../game/useDiceRolls.js';

const props = defineProps({
  gameId: { type: Number, required: true },
});

const gameName = 'Standardspil';
const players = [
  { number: 1, score: 0 },
  { number: 2, score: 0 },
];

const { rolls, latestRoll, currentPlayerNumber, error } = useDiceRolls(
  props.gameId,
  players.length,
);
</script>

<style scoped>
.game-room {
  min-height: 100vh;
  background-color: #f7f7f7;
  color: #212529;
}

.game-stage {
  min-height: 24rem;
}

.roll-area {
  display: flex;
  height: 100%;
  min-height: 24rem;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  padding: 3rem 1rem 0;
}

.game-details {
  padding-bottom: 0.5rem;
}

@media (max-width: 767.98px) {
  .game-stage {
    order: -1;
    min-height: 19rem;
  }

  .roll-area {
    min-height: 19rem;
    padding-top: 1.5rem;
  }
}
</style>
