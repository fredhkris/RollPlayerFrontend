<template>
  <section class="dice-display text-center">
    <p class="dice-caption text-uppercase small fw-semibold mb-3">
      <svg class="me-2" width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
        <path d="M3 1.5A1.5 1.5 0 0 0 1.5 3v10A1.5 1.5 0 0 0 3 14.5h10a1.5 1.5 0 0 0 1.5-1.5V3A1.5 1.5 0 0 0 13 1.5H3Zm1.5 3A1.5 1.5 0 1 1 7.5 4.5a1.5 1.5 0 0 1-3 0Zm7 7a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3ZM8 8a1 1 0 1 1 0-2 1 1 0 0 1 0 2Z"/>
      </svg>
      Seneste kast
    </p>
    <div class="player-dice-row d-flex flex-wrap justify-content-center gap-3">
      <article
        v-for="playerRoll in playerRolls"
        :key="playerRoll.playerNumber"
        class="player-die d-flex flex-column align-items-center"
        :class="`player-die-${playerRoll.playerNumber}`"
      >
        <p class="player-die-name mb-2">{{ playerLabel(playerRoll.playerNumber) }}</p>
        <Transition name="dice-shake" mode="out-in">
          <div
            :key="playerRoll.roll?.id ?? `player-${playerRoll.playerNumber}-empty`"
            class="dice-result"
            role="img"
            :aria-label="
              playerRoll.roll
                ? `${playerLabel(playerRoll.playerNumber)} slog ${playerRoll.roll.value}`
                : `Intet kast endnu for ${playerLabel(playerRoll.playerNumber)}`
            "
          >
            <span v-for="position in 9" :key="position" class="dice-cell">
              <span
                v-if="pipPositions(playerRoll.roll?.value).includes(position)"
                class="die-pip"
              ></span>
            </span>
          </div>
        </Transition>
        <p class="dice-subtitle mt-2 mb-0">
          {{ playerRoll.roll ? `Kast nr. ${playerRoll.roll.throwNumber}` : 'Intet kast endnu' }}
        </p>
      </article>
    </div>
    <p v-if="error" class="dice-error mt-3 mb-0" role="alert">{{ error }}</p>
  </section>
</template>

<script setup>
import { playerLabel } from '../../game/rolls.js';

defineProps({
  playerRolls: { type: Array, required: true },
  error: { type: String, default: '' },
});

const pipLayouts = {
  1: [5],
  2: [3, 7],
  3: [3, 5, 7],
  4: [1, 3, 7, 9],
  5: [1, 3, 5, 7, 9],
  6: [1, 3, 4, 6, 7, 9],
};

function pipPositions(value) {
  return pipLayouts[value] ?? [];
}
</script>

<style scoped>
.dice-display {
  width: 100%;
}

.dice-caption {
  color: #a8c8ad;
  letter-spacing: 0.08em;
}

.player-dice-row {
  width: 100%;
}

.player-die {
  min-width: 8rem;
  padding: 0.65rem 0.85rem;
  border: 1px solid rgba(132, 174, 139, 0.14);
  border-radius: 1rem;
  background: rgba(16, 23, 19, 0.45);
}

.player-die-name {
  font-size: 0.9rem;
  font-weight: 700;
}

.player-die-1 .player-die-name {
  color: #ff9caf;
}

.player-die-2 .player-die-name {
  color: #a9c7ff;
}

.dice-result {
  display: grid;
  width: 5.25rem;
  height: 5.25rem;
  padding: 0.65rem;
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: repeat(3, 1fr);
  border: 1px solid rgba(132, 174, 139, 0.3);
  border-radius: 1.2rem;
  background: linear-gradient(145deg, #24352a, #19251d);
  box-shadow: 0 1rem 2rem rgba(0, 0, 0, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.12);
  transform-origin: center;
  transition: box-shadow 180ms ease;
}

.player-die-1 .dice-result {
  background: #38212d;
  border-color: rgba(255, 156, 175, 0.35);
  color: #ff9caf;
}

.player-die-2 .dice-result {
  background: #202b42;
  border-color: rgba(169, 199, 255, 0.35);
  color: #a9c7ff;
}

.dice-cell {
  display: flex;
  align-items: center;
  justify-content: center;
}

.die-pip {
  width: 0.62rem;
  height: 0.62rem;
  border-radius: 50%;
  background: currentColor;
}

.dice-result:hover {
  box-shadow: 0 1.2rem 2.2rem rgba(0, 0, 0, 0.38), inset 0 1px 0 rgba(255, 255, 255, 0.16);
}

.dice-shake-enter-active {
  animation: dice-shake 620ms cubic-bezier(0.36, 0.07, 0.19, 0.97);
}

@keyframes dice-shake {
  0%,
  100% {
    transform: translateX(0);
  }

  15% {
    transform: translateX(-0.45rem);
  }

  30% {
    transform: translateX(0.4rem);
  }

  45% {
    transform: translateX(-0.3rem);
  }

  60% {
    transform: translateX(0.2rem);
  }

  75% {
    transform: translateX(-0.1rem);
  }
}

.dice-subtitle {
  color: #a6b1a7;
  font-size: 0.72rem;
}

.dice-error {
  color: #ff8793;
}

@media (prefers-reduced-motion: reduce) {
  .dice-shake-enter-active {
    animation: none;
  }
}
</style>
