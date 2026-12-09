<template>
  <svg :width="size" :height="size" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <rect x="3.8" y="3.8" width="16.4" height="16.4" rx="1.4" fill="currentColor"/>
    <circle v-for="[x, y] in pips" :key="`${x}-${y}`" :cx="x" :cy="y" r="1.25" fill="#285b3e"/>
  </svg>
</template>

<script setup>
defineProps({
  size: { type: Number, default: 26 },
});

const pips = [[8, 8], [16, 8], [12, 12], [8, 16], [16, 16]];
</script>
