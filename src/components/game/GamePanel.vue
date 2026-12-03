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
  border: 1px solid rgba(132, 174, 139, 0.16);
  border-radius: 1.25rem;
  background: linear-gradient(155deg, #1d271f, #171f19);
  box-shadow: 0 0.75rem 2rem rgba(0, 0, 0, 0.22);
}

.game-panel :deep(h2) {
  color: #a8c8ad;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}
</style>
