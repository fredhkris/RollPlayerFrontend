<template>
  <Teleport to="body">
    <div class="end-game-backdrop" @click.self="cancel">
      <section
        id="end-game-dialog"
        class="end-game-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="end-game-title"
        aria-describedby="end-game-description"
      >
        <p class="dialog-eyebrow text-uppercase fw-semibold mb-2">Afslut spil</p>
        <h2 id="end-game-title" class="dialog-title">Vil du afslutte spillet nu?</h2>
        <p id="end-game-description" class="dialog-text">
          Spillet stopper for alle spillere. Kun færdige runder tæller, så en runde i gang tæller ikke med.
        </p>

        <div class="standings" aria-label="Stillingen lige nu">
          <p class="standings-label text-uppercase fw-semibold mb-2">Hvis du afslutter nu</p>
          <ul class="list-unstyled mb-2">
            <li
              v-for="player in players"
              :key="player.number"
              class="standing d-flex align-items-center gap-2"
              :class="[`standing-player-${playerColor(player.number)}`, { 'is-leader': leaders.includes(player.number) }]"
            >
              <span class="standing-dot rounded-circle" aria-hidden="true"></span>
              <span class="standing-name">{{ playerLabel(player.number) }}</span>
              <span class="standing-score ms-auto">{{ player.score }} point</span>
            </li>
          </ul>
          <p class="standings-outcome mb-0">{{ outcome }}</p>
        </div>

        <p v-if="error" id="end-game-error" class="dialog-error mb-0" role="alert">{{ error }}</p>

        <div class="dialog-actions d-flex flex-wrap justify-content-end gap-2">
          <button id="cancel-end-game" ref="cancelButton" class="btn dialog-cancel" type="button" :disabled="isEnding" @click="cancel">
            Fortsæt spillet
          </button>
          <button
            id="confirm-end-game"
            class="btn dialog-confirm"
            type="button"
            :disabled="isEnding"
            @click="$emit('confirm')"
          >
            {{ isEnding ? 'Afslutter...' : 'Ja, afslut spillet' }}
          </button>
        </div>
      </section>
    </div>
  </Teleport>
</template>

<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue';
import { playerColor, usePlayerName } from '../../game/playerNames.js';

const props = defineProps({
  players: { type: Array, required: true },
  isEnding: { type: Boolean, default: false },
  error: { type: String, default: '' },
});

const emit = defineEmits(['confirm', 'cancel']);
const playerLabel = usePlayerName();
const cancelButton = ref(null);

const highestScore = computed(() => Math.max(0, ...props.players.map((player) => player.score)));
const leaders = computed(() =>
  props.players.filter((player) => player.score === highestScore.value).map((player) => player.number),
);
const outcome = computed(() =>
  leaders.value.length === 1
    ? `${playerLabel(leaders.value[0])} vinder spillet.`
    : 'Spillet ender uafgjort.',
);

function cancel() {
  if (!props.isEnding) {
    emit('cancel');
  }
}

function onKeydown(event) {
  if (event.key === 'Escape') {
    cancel();
  }
}

onMounted(() => {
  cancelButton.value?.focus();
  document.addEventListener('keydown', onKeydown);
});
onUnmounted(() => document.removeEventListener('keydown', onKeydown));
</script>

<style scoped>
.end-game-backdrop {
  position: fixed;
  inset: 0;
  z-index: 1050;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
  background: rgba(8, 12, 9, 0.72);
  backdrop-filter: blur(3px);
  animation: fade-in 160ms ease-out;
}

.end-game-dialog {
  width: min(100%, 27rem);
  padding: 1.5rem;
  border: 1px solid var(--rp-border);
  border-radius: 1.25rem;
  background: var(--rp-panel-background);
  box-shadow: 0 1.5rem 3.5rem rgba(0, 0, 0, 0.45);
  color: var(--rp-text);
  animation: rise-in 180ms ease-out;
}

.dialog-eyebrow,
.standings-label {
  color: var(--rp-accent);
  font-size: 0.66rem;
  letter-spacing: 0.12em;
}

.dialog-title {
  margin-bottom: 0.5rem;
  font-size: 1.3rem;
  font-weight: 800;
}

.dialog-text {
  margin-bottom: 1.1rem;
  color: var(--rp-muted);
  font-size: 0.9rem;
}

.standings {
  margin-bottom: 1.25rem;
  padding: 0.9rem 1rem;
  border: 1px solid rgba(132, 174, 139, 0.2);
  border-radius: 1rem;
  background: linear-gradient(145deg, rgba(33, 48, 36, 0.96), rgba(25, 37, 28, 0.96));
}

.standing {
  padding: 0.3rem 0;
  font-size: 0.92rem;
}

.standing-dot {
  width: 0.55rem;
  height: 0.55rem;
  background: var(--standing-color);
}

.standing-name {
  color: var(--standing-color);
  font-weight: 600;
}

.standing-score {
  color: var(--rp-muted);
  font-variant-numeric: tabular-nums;
}

.standing.is-leader .standing-score {
  color: var(--rp-gold);
  font-weight: 700;
}

.standing-player-1 { --standing-color: var(--rp-player-1); }
.standing-player-2 { --standing-color: var(--rp-player-2); }
.standing-player-3 { --standing-color: var(--rp-player-3); }
.standing-player-4 { --standing-color: var(--rp-player-4); }

.standings-outcome {
  padding-top: 0.6rem;
  border-top: 1px solid rgba(132, 174, 139, 0.15);
  color: var(--rp-gold);
  font-weight: 700;
}

.dialog-error {
  margin-bottom: 1rem !important;
  color: var(--rp-error);
  font-size: 0.9rem;
}

.dialog-cancel,
.dialog-confirm {
  padding: 0.6rem 1rem;
  border-radius: 0.75rem;
  font-weight: 600;
  transition: transform 160ms ease, background 160ms ease;
}

.dialog-cancel {
  border: 1px solid rgba(132, 174, 139, 0.35);
  background: #1b2a20;
  color: var(--rp-accent-light);
}

.dialog-cancel:hover:not(:disabled),
.dialog-cancel:focus-visible:not(:disabled) {
  border-color: var(--rp-accent);
  background: #223527;
  color: #fff;
}

.dialog-confirm {
  border: 1px solid #c4606d;
  background: linear-gradient(110deg, #8f3442, #702834);
  color: #fff;
}

.dialog-confirm:hover:not(:disabled),
.dialog-confirm:focus-visible:not(:disabled) {
  border-color: var(--rp-error);
  background: linear-gradient(110deg, #a23c4b, #7f2e3b);
  color: #fff;
  transform: translateY(-2px);
}

.dialog-confirm:focus-visible,
.dialog-cancel:focus-visible {
  box-shadow: 0 0 0 0.2rem rgba(255, 135, 147, 0.25);
}

.dialog-confirm:disabled,
.dialog-cancel:disabled {
  cursor: wait;
  opacity: 0.75;
}

@keyframes fade-in {
  from { opacity: 0; }
}

@keyframes rise-in {
  from {
    opacity: 0;
    transform: translateY(0.75rem) scale(0.98);
  }
}

@media (prefers-reduced-motion: reduce) {
  .end-game-backdrop,
  .end-game-dialog {
    animation: none;
  }
}
</style>
