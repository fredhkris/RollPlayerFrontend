<template>
  <GamePanel title="Point">
    <ul class="list-unstyled mb-0">
      <li v-for="player in players" :key="player.number" class="mb-2">
        {{ playerLabel(player.number) }}: {{ player.score }}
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
