<template>
  <section class="round-result-panel" role="status" aria-live="polite">
    <p class="result-label text-uppercase fw-semibold mb-2">Seneste runde</p>
    <div
      v-if="round && round.winnerPlayerNumber !== null"
      class="d-flex align-items-center gap-3"
      :class="`winner-player-${playerColor(round.winnerPlayerNumber)}`"
    >
      <span class="winner-color-indicator rounded-circle" aria-hidden="true"></span>
      <div>
        <p class="winner-name mb-1">{{ playerLabel(round.winnerPlayerNumber) }} vandt runde {{ round.number }}</p>
        <p class="winner-points mb-0">{{ round.points }} point tildelt</p>
      </div>
    </div>
    <p v-else-if="round?.isTie" class="round-tie mb-0">
      Runde {{ round.number }} er uafgjort · Ingen point
    </p>
    <p v-else class="round-waiting mb-0">
      Resultatet vises, når alle terninger i runden er kastet.
    </p>
  </section>
</template>

<script setup>
import { playerColor, usePlayerName } from '../../game/playerNames.js';

defineProps({
  round: { type: Object, default: null },
});

const playerLabel = usePlayerName();
</script>

<style scoped>
.round-result-panel {
  width: min(100%, 25rem);
  padding: 0.9rem 1rem;
  border: 1px solid rgba(132, 174, 139, 0.2);
  border-radius: 1rem;
  background: linear-gradient(145deg, rgba(33, 48, 36, 0.96), rgba(25, 37, 28, 0.96));
  box-shadow: 0 0.6rem 1.5rem rgba(0, 0, 0, 0.18);
}

.result-label {
  color: var(--rp-muted);
  font-size: 0.66rem;
  letter-spacing: 0.1em;
}

.winner-color-indicator {
  width: 0.9rem;
  height: 0.9rem;
  flex: 0 0 auto;
}

.winner-player-1 .winner-color-indicator {
  background: var(--rp-player-1);
}

.winner-player-2 .winner-color-indicator {
  background: var(--rp-player-2);
}

.winner-player-3 .winner-color-indicator {
  background: var(--rp-player-3);
}

.winner-player-4 .winner-color-indicator {
  background: var(--rp-player-4);
}

.winner-name {
  color: var(--rp-text);
  font-weight: 700;
}

.winner-points {
  color: var(--rp-accent);
  font-size: 0.82rem;
}

.round-tie {
  color: var(--rp-gold);
  font-weight: 600;
}

.round-waiting {
  color: var(--rp-muted);
  font-size: 0.85rem;
}
</style>
