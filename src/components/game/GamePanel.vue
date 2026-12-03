<template>
  <section class="game-panel h-100">
    <h2 class="h6 mb-4">{{ title }}</h2>
    <slot />
  </section>
</template>

<script setup>
defineProps({
  title: { type: String, required: true },
});
</script>

<style scoped>
.game-panel {
  padding: 1.5rem 1.25rem;
  background-color: #ddcece;
}
</style>
