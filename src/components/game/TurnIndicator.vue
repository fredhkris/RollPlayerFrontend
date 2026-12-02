<template>
  <div class="turn-indicator text-center" role="status">Tur: {{ playerLabel(playerNumber) }}</div>
</template>

<script setup>
import { playerLabel } from '../../game/rolls.js';

defineProps({
  playerNumber: { type: Number, required: true },
});
</script>

<style scoped>
.turn-indicator {
  min-width: 11rem;
  padding: 1.5rem;
  background-color: #dedede;
}
</style>
