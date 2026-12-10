<template>
  <svg :width="size" :height="size" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <g
      :transform="direction === 'left' ? 'scale(-1 1) translate(-16 0)' : undefined"
      stroke="currentColor"
      stroke-width="1.6"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <line class="shaft" x1="2" y1="8" x2="13" y2="8"/>
      <polyline class="head" points="9,4 13,8 9,12"/>
    </g>
  </svg>
</template>

<script setup>
defineProps({
  direction: { type: String, required: true, validator: (value) => ['left', 'right'].includes(value) },
  size: { type: Number, default: 17 },
});
</script>
