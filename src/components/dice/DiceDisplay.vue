<template>
  <section class="dice-display text-center">
    <p class="dice-caption text-uppercase small fw-semibold mb-3">
      Seneste kast
    </p>
    <div class="player-dice-row">
      <article
        v-for="playerRoll in playerRolls"
        :key="playerRoll.playerNumber"
        class="player-die"
        :class="`player-die-${playerColor(playerRoll.playerNumber)}`"
      >
        <p class="player-die-name mb-2">{{ playerLabel(playerRoll.playerNumber) }}</p>
        <div class="dice-set" :class="{ 'dice-set-four': diceCount === 4 }">
          <Transition
            v-for="(roll, index) in diceForPlayer(playerRoll)"
            :key="`player-${playerRoll.playerNumber}-die-${index}`"
            name="dice-shake"
            mode="out-in"
          >
            <div
              :key="roll?.id ?? `player-${playerRoll.playerNumber}-die-${index}-empty`"
              class="dice-result"
              role="img"
              :aria-label="dieLabel(playerRoll.playerNumber, roll, index)"
            >
              <span class="die-number">{{ roll?.value ?? '–' }}</span>
            </div>
          </Transition>
        </div>
        <p class="dice-subtitle mt-2 mb-0">
          {{ playerRoll.dice.length ? 'Seneste kast' : 'Intet kast endnu' }}
        </p>
      </article>
    </div>
    <p v-if="error" class="dice-error mt-3 mb-0" role="alert">{{ error }}</p>
  </section>
</template>

<script setup>
import { playerColor, usePlayerName } from '../../game/playerNames.js';

const props = defineProps({
  playerRolls: { type: Array, required: true },
  diceCount: { type: Number, default: 1 },
  error: { type: String, default: '' },
});

function diceForPlayer(playerRoll) {
  return Array.from({ length: props.diceCount }, (_, index) => playerRoll.dice[index] ?? null);
}

function dieLabel(playerNumber, roll, index) {
  const die = `terning ${index + 1}`;

  return roll
    ? `${playerLabel(playerNumber)}, ${die}: ${roll.value}`
    : `Intet kast endnu for ${playerLabel(playerNumber)}, ${die}`;
}

const playerLabel = usePlayerName();
</script>

<style scoped>
.dice-display {
  width: 100%;
}

.dice-caption {
  color: var(--rp-accent);
  letter-spacing: 0.08em;
}

.player-dice-row {
  width: 100%;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
}

.player-die {
  min-width: 0;
  padding: 0.65rem 0.85rem;
  border: 1px solid rgba(132, 174, 139, 0.14);
  border-radius: 1rem;
  background: rgba(16, 23, 19, 0.45);
}

.player-die-name {
  text-align: center;
  font-size: 0.9rem;
  font-weight: 700;
}

.player-die-1 .player-die-name {
  color: var(--rp-player-1);
}

.player-die-2 .player-die-name {
  color: var(--rp-player-2);
}

.player-die-3 .player-die-name {
  color: var(--rp-player-3);
}

.player-die-4 .player-die-name {
  color: var(--rp-player-4);
}

.dice-set {
  display: flex;
  width: 100%;
  max-width: 13.5rem;
  margin: 0 auto;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.75rem;
}

.dice-set-four {
  max-width: 8.75rem;
}

.dice-result {
  display: grid;
  width: 4rem;
  height: 4rem;
  flex: 0 0 4rem;
  padding: 0.65rem;
  place-items: center;
  border: 1px solid rgba(132, 174, 139, 0.3);
  border-radius: 1.2rem;
  background: linear-gradient(145deg, #24352a, #19251d);
  box-shadow: 0 1rem 2rem rgba(0, 0, 0, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.12);
  transform-origin: center;
  transition: box-shadow 180ms ease;
}

.player-die-1 .dice-result {
  background: var(--rp-player-1-background);
  border-color: rgba(255, 156, 175, 0.35);
  color: var(--rp-player-1);
}

.player-die-2 .dice-result {
  background: var(--rp-player-2-background);
  border-color: rgba(169, 199, 255, 0.35);
  color: var(--rp-player-2);
}

.player-die-3 .dice-result {
  background: var(--rp-player-3-background);
  border-color: rgba(159, 224, 166, 0.35);
  color: var(--rp-player-3);
}

.player-die-4 .dice-result {
  background: var(--rp-player-4-background);
  border-color: rgba(255, 223, 122, 0.35);
  color: var(--rp-player-4);
}

.die-number {
  font-size: clamp(1.4rem, 4vw, 2.2rem);
  font-weight: 800;
  line-height: 1;
  font-variant-numeric: tabular-nums;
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
  color: var(--rp-muted);
  font-size: 0.72rem;
}

.dice-error {
  color: var(--rp-error);
}

@media (max-width: 991.98px) {
  .player-dice-row {
    grid-template-columns: 1fr;
  }
}

@media (prefers-reduced-motion: reduce) {
  .dice-shake-enter-active {
    animation: none;
  }
}
</style>
