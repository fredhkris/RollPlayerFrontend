<template>
  <svg :width="size" :height="size" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path
      :d="direction === 'left' ? 'M 14 8 H 3 M 7 4 L 3 8 L 7 12' : 'M 2 8 H 13 M 9 4 L 13 8 L 9 12'"
      stroke="currentColor"
      stroke-width="1.6"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </svg>
</template>

<script setup>
defineProps({
  direction: { type: String, required: true, validator: (value) => ['left', 'right'].includes(value) },
  size: { type: Number, default: 17 },
});
</script>
