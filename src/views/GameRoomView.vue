<template>
  <main class="container-fluid game-room py-3 py-md-4">
    <div class="row g-3 g-lg-4 align-items-stretch">
      <aside class="col-12 col-md-3 col-lg-2">
        <Scoreboard :players="players" />
      </aside>

      <section class="col-12 col-md-6 col-lg-8 game-stage">
        <div class="roll-area">
          <DiceRoller
            :value="latestRoll"
            :player-number="currentPlayerNumber"
            :error="apiError"
          />
          <TurnIndicator :player="currentPlayer" />
        </div>
      </section>

      <aside class="col-12 col-md-3 col-lg-2">
        <RollHistory :rolls="rolls" />
      </aside>
    </div>

    <footer class="game-details mt-4 px-2">
      <p class="mb-3">You are playing: {{ gameName }}</p>
      <p class="mb-0">Turn: {{ turnNumber }}</p>
    </footer>
  </main>
</template>

<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue';
import DiceRoller from '../components/dice/DiceRoller.vue';
import RollHistory from '../components/game/RollHistory.vue';
import Scoreboard from '../components/game/Scoreboard.vue';
import TurnIndicator from '../components/game/TurnIndicator.vue';

const props = defineProps({
  gameId: {
    type: Number,
    required: true,
  },
});

// In production VITE_API_URL points at the Azure API; in dev it is unset and the Vite proxy handles /api.
const apiBaseUrl = import.meta.env.VITE_API_URL ?? '';
const diceRollEndpoint = `${apiBaseUrl}/api/diceroll`;
const gameName = 'Custom game';
const players = [
  { name: 'Player 1', score: 0 },
  { name: 'Player 2', score: 0 },
];
const currentPlayerNumber = ref(1);
const currentPlayer = computed(() => `Player ${currentPlayerNumber.value}`);
const latestRoll = ref(null);
const rolls = ref([]);
const isLoading = ref(false);
const apiError = ref('');
const turnNumber = computed(() => rolls.value.length + 1);
let pollingTimer;

onMounted(() => {
  loadRolls();
  pollingTimer = window.setInterval(loadRolls, 1000);
});

onUnmounted(() => {
  window.clearInterval(pollingTimer);
});

async function loadRolls() {
  if (isLoading.value) {
    return;
  }

  isLoading.value = true;

  try {
    let response;
    try {
      response = await fetch(diceRollEndpoint, {
        headers: { Accept: 'application/json' },
      });
    } catch {
      throw new Error('Raspberry Pi er frakoblet: API’et kan ikke nås.');
    }

    if (!response.ok) {
      throw new Error(`Raspberry Pi er frakoblet: API-fejl ${response.status}.`);
    }

    const data = await response.json();
    if (!Array.isArray(data) || !data.every(isDiceRoll)) {
      throw new Error('API-svaret indeholder ugyldige terningekast.');
    }

    const gameRolls = data
      .filter((roll) => roll.diceGameId === props.gameId)
      .sort((first, second) => first.id - second.id);
    const validGameRolls = gameRolls.filter((roll) => roll.value >= 1 && roll.value <= 6);

    apiError.value = '';
    rolls.value = validGameRolls.map((roll, index) => {
      const previousRollsByPlayer = validGameRolls
        .slice(0, index)
        .filter((previousRoll) => previousRoll.playerNumber === roll.playerNumber).length;

      return {
        player: `Player ${roll.playerNumber}`,
        value: roll.value,
        throw: previousRollsByPlayer + 1,
      };
    });
    latestRoll.value = validGameRolls.at(-1)?.value ?? null;
    const lastPlayerNumber = validGameRolls.at(-1)?.playerNumber;
    currentPlayerNumber.value = lastPlayerNumber === undefined
      ? 1
      : (lastPlayerNumber % players.length) + 1;
  } catch (error) {
    apiError.value = error instanceof Error ? error.message : 'Kunne ikke hente terningekast.';
  } finally {
    isLoading.value = false;
  }
}

function isDiceRoll(roll) {
  return roll !== null
    && typeof roll === 'object'
    && Number.isInteger(roll.id)
    && Number.isInteger(roll.diceGameId)
    && Number.isInteger(roll.playerNumber)
    && Number.isInteger(roll.value)
    && typeof roll.rolledAt === 'string';
}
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
