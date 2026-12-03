<template>
  <section class="dice-display text-center">
    <p class="dice-caption text-uppercase small fw-semibold mb-3">
      <svg class="me-2" width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
        <path d="M3 1.5A1.5 1.5 0 0 0 1.5 3v10A1.5 1.5 0 0 0 3 14.5h10a1.5 1.5 0 0 0 1.5-1.5V3A1.5 1.5 0 0 0 13 1.5H3Zm1.5 3A1.5 1.5 0 1 1 7.5 4.5a1.5 1.5 0 0 1-3 0Zm7 7a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3ZM8 8a1 1 0 1 1 0-2 1 1 0 0 1 0 2Z"/>
      </svg>
      Seneste kast
    </p>
    <output
      class="dice-result mb-4"
      aria-live="polite"
      :aria-label="value === null ? 'Intet kast endnu' : `Resultat: ${value}`"
    >
      {{ value ?? '-' }}
    </output>
    <p class="dice-subtitle mt-3 mb-0">Afventer kast fra {{ playerLabel(playerNumber) }}</p>
    <p v-if="error" class="dice-error mt-3 mb-0" role="alert">{{ error }}</p>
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
.dice-display {
  width: 100%;
}

.dice-caption {
  color: #a8c8ad;
  letter-spacing: 0.08em;
}

.dice-result {
  display: inline-flex;
  width: 6rem;
  height: 6rem;
  align-items: center;
  justify-content: center;
  border: 1px solid rgba(132, 174, 139, 0.3);
  border-radius: 1.5rem;
  background: linear-gradient(145deg, #2d4533, #203127);
  box-shadow: 0 1rem 2rem rgba(0, 0, 0, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.12);
  color: #dce9de;
  font-size: 3rem;
  font-weight: 700;
  line-height: 1;
  transition: transform 180ms ease, box-shadow 180ms ease;
}

.dice-result:hover {
  transform: translateY(-3px) rotate(2deg);
  box-shadow: 0 1.2rem 2.2rem rgba(0, 0, 0, 0.38), inset 0 1px 0 rgba(255, 255, 255, 0.16);
}

.dice-subtitle {
  color: #a6b1a7;
}

.dice-error {
  color: #ff8793;
}
</style>
