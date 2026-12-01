<template>
  <section class="text-center" aria-labelledby="roll-heading">
    <h2 id="roll-heading" class="h5 mb-4">Roll:</h2>
    <output
      class="dice-result mb-4"
      aria-live="polite"
      :aria-label="value === null ? 'No roll yet' : `Roll result: ${value}`"
    >
      {{ value ?? '-' }}
    </output>
    <p class="text-secondary mt-3 mb-0">Afventer kast fra spiller {{ playerNumber }}</p>
    <p v-if="error" class="text-danger mt-3 mb-0" role="alert">{{ error }}</p>
  </section>
</template>

<script setup>
defineProps({
  value: {
    type: Number,
    default: null,
  },
  playerNumber: {
    type: Number,
    required: true,
  },
  error: {
    type: String,
    default: '',
  },
});
</script>

<style scoped>
.dice-result {
  display: inline-flex;
  width: 3.5rem;
  height: 3.5rem;
  align-items: center;
  justify-content: center;
  background-color: #dedede;
  color: #161616;
  font-size: 2rem;
  line-height: 1;
}
</style>
