<template>
  <GamePanel title="Point">
    <ul class="list-unstyled mb-0">
      <li
        v-for="player in players"
        :key="player.number"
        class="player-score d-flex align-items-center gap-2 mb-2"
        :class="player.number === 1 ? 'player-one' : 'player-two'"
      >
        <span class="player-icon d-inline-flex align-items-center justify-content-center rounded-circle" aria-hidden="true">
          <svg width="17" height="17" viewBox="0 0 16 16" fill="currentColor">
            <path d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm5.5 6a5.5 5.5 0 0 0-11 0h11Z"/>
          </svg>
        </span>
        <span class="flex-grow-1">{{ playerLabel(player.number) }}</span>
        <span class="score-pill badge rounded-pill">{{ player.score }}</span>
      </li>
    </ul>
  </GamePanel>
</template>

<script setup>
import { playerLabel } from '../../game/rolls.js';
import GamePanel from './GamePanel.vue';

defineProps({
  players: { type: Array, required: true },
});
</script>

<style scoped>
.player-score {
  padding: 0.65rem 0.6rem;
  border-radius: 0.85rem;
  font-size: 0.9rem;
  font-weight: 600;
}

.player-one {
  background: #38212d;
  color: #ff9caf;
}

.player-two {
  background: #202b42;
  color: #a9c7ff;
}

.player-icon {
  width: 2rem;
  height: 2rem;
  background: rgba(255, 255, 255, 0.08);
}

.score-pill {
  min-width: 1.8rem;
  background: rgba(255, 255, 255, 0.12);
  color: inherit;
}
</style>
