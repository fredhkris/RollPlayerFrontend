<template>
  <GamePanel title="Spillog">
    <ol class="roll-list list-unstyled mb-0">
      <li v-for="roll in newestFirst" :key="roll.id" class="roll-entry d-flex align-items-center gap-2 mb-2">
        <span
          class="roll-icon d-inline-grid align-items-center justify-content-center rounded-3"
          :class="{ 'roll-icon-number': !usesPips(sides) }"
          role="img"
          :aria-label="`Terningen viste ${roll.value}`"
        >
          <template v-if="usesPips(sides)">
            <span v-for="position in 9" :key="position" class="roll-die-cell">
              <span v-if="pipPositions(roll.value).includes(position)" class="roll-die-pip"></span>
            </span>
          </template>
          <span v-else class="roll-die-number">{{ roll.value }}</span>
        </span>
        <div class="min-w-0 flex-grow-1">
          <div class="roll-player text-truncate">{{ playerLabel(roll.playerNumber) }}</div>
          <div class="roll-number">Kast nr. {{ roll.throwNumber }}</div>
        </div>
      </li>
    </ol>
    <p v-if="newestFirst.length === 0" class="empty-history mb-0">Dine kast vises her.</p>
  </GamePanel>
</template>

<script setup>
import { computed } from 'vue';
import { DEFAULT_DICE_SIDES, pipPositions, playerLabel, usesPips } from '../../game/rolls.js';
import GamePanel from './GamePanel.vue';

const props = defineProps({
  rolls: { type: Array, required: true },
  sides: { type: Number, default: DEFAULT_DICE_SIDES },
});

const newestFirst = computed(() => [...props.rolls].reverse());
</script>

<style scoped>
.roll-list {
  max-height: 18rem;
  overflow-y: auto;
  padding-right: 0.25rem;
  scrollbar-color: #3a4b3e #171f19;
  scrollbar-width: thin;
}

.roll-list::-webkit-scrollbar {
  width: 0.55rem;
}

.roll-list::-webkit-scrollbar-track {
  border-radius: 999px;
  background: #171f19;
}

.roll-list::-webkit-scrollbar-thumb {
  border: 1px solid #171f19;
  border-radius: 999px;
  background: #3a4b3e;
}

.roll-list::-webkit-scrollbar-thumb:hover {
  background: #4f6855;
}

.roll-entry {
  min-width: 0;
  padding: 0.55rem 0.45rem;
  border-radius: 0.8rem;
  background: #202b23;
}

.roll-icon {
  width: 2rem;
  height: 2rem;
  flex: 0 0 auto;
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: repeat(3, 1fr);
  background: #2b3d30;
  color: #b6d1bc;
}

.roll-icon-number {
  grid-template-columns: 1fr;
  grid-template-rows: 1fr;
  place-items: center;
}

.roll-die-number {
  font-size: 0.85rem;
  font-weight: 800;
  line-height: 1;
}

.roll-die-cell {
  display: flex;
  align-items: center;
  justify-content: center;
}

.roll-die-pip {
  width: 0.3rem;
  height: 0.3rem;
  border-radius: 50%;
  background: currentColor;
}

.roll-player {
  color: #e3ece4;
  font-size: 0.78rem;
  font-weight: 700;
}

.roll-number {
  color: #a7a5b6;
  font-size: 0.68rem;
}

.empty-history {
  padding: 0.4rem 0;
  color: #a7a5b6;
  font-size: 0.8rem;
}
</style>
