<template>
  <GamePanel title="Spillog">
    <ol class="roll-list list-unstyled mb-0">
      <li v-for="roll in newestFirst" :key="roll.id" class="roll-entry d-flex align-items-center gap-2 mb-2">
        <span class="roll-icon d-inline-flex align-items-center justify-content-center rounded-3" aria-hidden="true">
          <svg width="17" height="17" viewBox="0 0 16 16" fill="currentColor">
            <path d="M3 1.5A1.5 1.5 0 0 0 1.5 3v10A1.5 1.5 0 0 0 3 14.5h10a1.5 1.5 0 0 0 1.5-1.5V3A1.5 1.5 0 0 0 13 1.5H3Zm1.5 3A1.5 1.5 0 1 1 7.5 4.5a1.5 1.5 0 0 1-3 0Zm7 7a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3ZM8 8a1 1 0 1 1 0-2 1 1 0 0 1 0 2Z"/>
          </svg>
        </span>
        <div class="min-w-0 flex-grow-1">
          <div class="roll-player text-truncate">{{ playerLabel(roll.playerNumber) }}</div>
          <div class="roll-number">Kast nr. {{ roll.throwNumber }}</div>
        </div>
        <span class="roll-value badge rounded-circle">{{ roll.value }}</span>
      </li>
    </ol>
    <p v-if="newestFirst.length === 0" class="empty-history mb-0">Dine kast vises her.</p>
  </GamePanel>
</template>

<script setup>
import { computed } from 'vue';
import { playerLabel } from '../../game/rolls.js';
import GamePanel from './GamePanel.vue';

const props = defineProps({
  rolls: { type: Array, required: true },
});

const newestFirst = computed(() => [...props.rolls].reverse());
</script>

<style scoped>
.roll-list {
  max-height: 18rem;
  overflow-y: auto;
  padding-right: 0.25rem;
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
  background: #2b3d30;
  color: #b6d1bc;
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

.roll-value {
  display: inline-flex;
  width: 1.75rem;
  height: 1.75rem;
  flex: 0 0 auto;
  align-items: center;
  justify-content: center;
  background: #39744f;
  color: #fff;
  font-size: 0.85rem;
}

.empty-history {
  padding: 0.4rem 0;
  color: #a7a5b6;
  font-size: 0.8rem;
}
</style>
