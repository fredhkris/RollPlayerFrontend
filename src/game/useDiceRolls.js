import { computed, onMounted, onUnmounted, ref } from 'vue';
import { getDiceRolls } from '../api/diceGames.js';
import {
  DEFAULT_DICE_SIDES,
  nextPlayerNumber,
  numberThrowsPerPlayer,
  rollsForGame,
} from './rolls.js';

const POLL_INTERVAL_MS = 1000;

export function useDiceRolls(gameId, playerCount, diceCount = 1, sides = DEFAULT_DICE_SIDES) {
  const rolls = ref([]);
  const error = ref('');
  let isLoading = false;
  let timer;

  async function loadRolls() {
    if (isLoading) {
      return;
    }
    isLoading = true;

    try {
      const allRolls = await getDiceRolls();
      rolls.value = numberThrowsPerPlayer(rollsForGame(allRolls, gameId, sides));
      error.value = '';
    } catch (e) {
      error.value = e.message;
    } finally {
      isLoading = false;
    }
  }

  onMounted(() => {
    loadRolls();
    timer = setInterval(loadRolls, POLL_INTERVAL_MS);
  });
  function stopPolling() {
    if (timer !== undefined) {
      clearInterval(timer);
      timer = undefined;
    }
  }
  onUnmounted(stopPolling);

  const latestRoll = computed(() => rolls.value.at(-1) ?? null);
  const currentPlayerNumber = computed(() => {
    const count = typeof playerCount === 'function' ? playerCount() : playerCount;
    return nextPlayerNumber(latestRoll.value, count, diceCount);
  });

  return { rolls, latestRoll, currentPlayerNumber, error, stopPolling };
}
