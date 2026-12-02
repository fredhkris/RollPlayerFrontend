<template>
  <section class="text-center">
    <h2 class="h5 mb-4">Kast:</h2>
    <output
      class="dice-result mb-4"
      aria-live="polite"
      :aria-label="value === null ? 'Intet kast endnu' : `Resultat: ${value}`"
    >
      {{ value ?? '-' }}
    </output>
    <p class="text-secondary mt-3 mb-0">Afventer kast fra {{ playerLabel(playerNumber) }}</p>
    <p v-if="error" class="text-danger mt-3 mb-0" role="alert">{{ error }}</p>
  </section>
</template>

<script setup>
import { playerLabel } from '../../game/rolls.js';

defineProps({
  value: { type: Number, default: null },
  playerNumber: { type: Number, required: true },
  error: { type: String, default: '' },
});
</script>

<style scoped>
.dice-result {
  display: inline-flex;
  width: 3.5rem;
  height: 3.5rem;
  align-items: center;
  justify-content: center;
  background-color: #dedede;
  color: #161616;
  font-size: 2rem;
  line-height: 1;
}
</style>
