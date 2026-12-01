<template>
  <section class="game-panel h-100" aria-labelledby="roll-history-heading">
    <h2 id="roll-history-heading" class="h6 mb-4">Gamelog</h2>
    <ol class="roll-list list-unstyled mb-0">
      <li
        v-for="(roll, index) in newestFirstRolls"
        :key="`${roll.player}-${roll.throw}-${index}`"
        class="roll-entry"
      >
        <div>{{ roll.player }}</div>
        <div>Roll: {{ roll.value }} | Throw: {{ roll.throw }}</div>
      </li>
    </ol>
  </section>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  rolls: {
    type: Array,
    required: true,
  },
});

const newestFirstRolls = computed(() => [...props.rolls].reverse());
</script>

<style scoped>
.game-panel {
  padding: 1.5rem 1.25rem;
  background-color: #ddcece;
}

.roll-list {
  max-height: 18rem;
  overflow-y: auto;
  padding-right: 0.25rem;
  line-height: 1.25;
}

.roll-entry {
  margin-bottom: 0.5rem;
}
</style>
