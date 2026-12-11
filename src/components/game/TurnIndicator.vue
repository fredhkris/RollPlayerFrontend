<template>
  <div class="turn-indicator d-inline-flex align-items-center justify-content-center gap-2 text-center" role="status">
    <TurnIcon />
    Tur: {{ playerLabel(playerNumber) }}
  </div>
</template>

<script setup>
import { usePlayerName } from '../../game/playerNames.js';
import TurnIcon from '../icons/TurnIcon.vue';

defineProps({
  playerNumber: { type: Number, required: true },
});

const playerLabel = usePlayerName();
</script>

<style scoped>
.turn-indicator {
  min-width: 11rem;
  padding: 0.85rem 1.5rem;
  border: 1px solid rgba(255, 193, 7, 0.28);
  border-radius: 999px;
  background: linear-gradient(100deg, #3c3019, #332819);
  box-shadow: 0 0.4rem 1rem rgba(0, 0, 0, 0.22);
  color: var(--rp-gold);
  font-weight: 600;
}
</style>
