<template>
  <div class="turn-indicator d-inline-flex align-items-center justify-content-center gap-2 text-center" role="status">
    <svg width="17" height="17" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <path d="M8 3.5a4.5 4.5 0 1 0 4.39 5.5h1.54A6 6 0 1 1 12 4.16V2h1.5v5H8.5V5.5h2.34A4.48 4.48 0 0 0 8 3.5Z"/>
    </svg>
    Tur: {{ playerLabel(playerNumber) }}
  </div>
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
  padding: 0.85rem 1.5rem;
  border: 1px solid rgba(255, 193, 7, 0.28);
  border-radius: 999px;
  background: linear-gradient(100deg, #3c3019, #332819);
  box-shadow: 0 0.4rem 1rem rgba(0, 0, 0, 0.22);
  color: #ffd36b;
  font-weight: 600;
}
</style>
