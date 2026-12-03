<template>
  <GamePanel :title="title">
    <TransitionGroup name="leaderboard" tag="ul" class="list-unstyled mb-0">
      <li
        v-for="player in sortedPlayers"
        :key="player.number"
        class="player-score d-flex align-items-center gap-2 mb-2"
        :class="[
          player.number === 1 ? 'player-one' : 'player-two',
          { 'is-leading': player.number === leaderNumber },
        ]"
      >
        <span class="player-icon d-inline-flex align-items-center justify-content-center rounded-circle" aria-hidden="true">
          <svg width="17" height="17" viewBox="0 0 16 16" fill="currentColor">
            <path d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm5.5 6a5.5 5.5 0 0 0-11 0h11Z"/>
          </svg>
        </span>
        <span class="flex-grow-1">{{ playerLabel(player.number) }}</span>
        <span class="score-pill badge rounded-pill">{{ player.score }}</span>
      </li>
    </TransitionGroup>
  </GamePanel>
</template>

<script setup>
import { computed } from 'vue';
import { playerLabel } from '../../game/rolls.js';
import GamePanel from './GamePanel.vue';

const props = defineProps({
  players: { type: Array, required: true },
  title: { type: String, default: 'Point' },
});

const sortedPlayers = computed(() =>
  [...props.players].sort(
    (firstPlayer, secondPlayer) =>
      secondPlayer.score - firstPlayer.score || firstPlayer.number - secondPlayer.number,
  ),
);
const leaderNumber = computed(() => {
  const [firstPlayer, secondPlayer] = sortedPlayers.value;
  return secondPlayer && firstPlayer.score > secondPlayer.score
    ? firstPlayer.number
    : null;
});
</script>

<style scoped>
.player-score {
  padding: 0.65rem 0.6rem;
  border-radius: 0.85rem;
  font-size: 0.9rem;
  font-weight: 600;
  will-change: transform;
}

.leaderboard-move {
  transition: transform 450ms cubic-bezier(0.2, 0.8, 0.2, 1);
}

.is-leading {
  box-shadow: 0 0 0 1px rgba(132, 174, 139, 0.3);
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

@media (prefers-reduced-motion: reduce) {
  .player-score {
    will-change: auto;
  }

  .leaderboard-move {
    transition-duration: 0.01ms;
  }
}
</style>
