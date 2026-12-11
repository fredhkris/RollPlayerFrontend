<template>
  <section class="game-end-panel" role="status" aria-live="polite">
    <p class="result-label text-uppercase fw-semibold mb-2">
      {{ result.reason === 'stopped' ? 'Spillet blev afsluttet før tid' : 'Spillet er slut' }}
    </p>
    <h2 v-if="result.winnerPlayerNumber !== null" class="game-end-title">
      {{ playerLabel(result.winnerPlayerNumber) }} vinder!
    </h2>
    <h2 v-else class="game-end-title">Spillet endte uafgjort</h2>
    <p v-if="result.reason === 'stopped' && result.roundsPlayed === 0" class="game-end-summary mb-0">
      Spillet blev stoppet, før første runde var færdig.
    </p>
    <p v-else-if="result.reason === 'stopped'" class="game-end-summary mb-0">
      Spillet blev stoppet efter {{ result.roundsPlayed }} {{ result.roundsPlayed === 1 ? 'færdig runde' : 'færdige runder' }}.
      En runde i gang tæller ikke med.
    </p>
    <p v-else class="game-end-summary mb-0">
      Spillet sluttede efter {{ result.roundsPlayed }} {{ result.roundsPlayed === 1 ? 'runde' : 'runder' }}.
    </p>
  </section>
</template>

<script setup>
import { usePlayerName } from '../../game/playerNames.js';

defineProps({
  result: { type: Object, required: true },
});

const playerLabel = usePlayerName();
</script>

<style scoped>
.game-end-panel {
  width: min(100%, 30rem);
  padding: 1.25rem;
  border: 1px solid rgba(255, 211, 107, 0.45);
  border-radius: 1rem;
  background: linear-gradient(145deg, rgba(62, 49, 25, 0.98), rgba(43, 36, 24, 0.98));
  box-shadow: 0 0.8rem 2rem rgba(0, 0, 0, 0.3);
  text-align: center;
}

.result-label {
  color: var(--rp-muted);
  font-size: 0.66rem;
  letter-spacing: 0.1em;
}

.game-end-title {
  margin-bottom: 0.65rem;
  color: var(--rp-gold);
  font-size: 1.35rem;
  font-weight: 800;
}

.game-end-summary {
  color: #e4e6d9;
  font-size: 0.9rem;
}
</style>
