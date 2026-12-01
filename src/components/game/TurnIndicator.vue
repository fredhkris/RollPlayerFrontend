<template>
  <div class="turn-indicator text-center" role="status">
    {{ player }}’s turn
  </div>
</template>

<script setup>
defineProps({
  player: {
    type: String,
    required: true,
  },
});
</script>

<style scoped>
.turn-indicator {
  min-width: 11rem;
  padding: 1.5rem;
  background-color: #dedede;
}
</style>
