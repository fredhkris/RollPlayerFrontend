<template>
  <section class="game-panel h-100" aria-labelledby="scoreboard-heading">
    <h2 id="scoreboard-heading" class="h6 mb-4">Score</h2>
    <ul class="list-unstyled mb-0">
      <li v-for="player in players" :key="player.name" class="mb-2">
        {{ player.name }}: {{ player.score }}
      </li>
    </ul>
  </section>
</template>

<script setup>
defineProps({
  players: {
    type: Array,
    required: true,
  },
});
</script>

<style scoped>
.game-panel {
  padding: 1.5rem 1.25rem;
  background-color: #ddcece;
}
</style>
