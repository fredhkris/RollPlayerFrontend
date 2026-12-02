<template>
  <GamePanel title="Spillog">
    <ol class="roll-list list-unstyled mb-0">
      <li v-for="roll in newestFirst" :key="roll.id" class="mb-2">
        <div>{{ playerLabel(roll.playerNumber) }}</div>
        <div>Kast: {{ roll.value }} | Nr.: {{ roll.throwNumber }}</div>
      </li>
    </ol>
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
  line-height: 1.25;
}
</style>
