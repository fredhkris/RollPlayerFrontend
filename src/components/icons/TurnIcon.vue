<template>
  <svg width="17" height="17" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
    <circle
      class="circular-arrow"
      cx="8"
      cy="8"
      r="5.25"
      pathLength="360"
      :stroke-dasharray="`${arcDegrees} ${360 - arcDegrees}`"
      transform="rotate(13 8 8)"
    />
    <polyline class="arrow-head" points="12.75,2 12.75,6.25 8.5,6.25" stroke-linejoin="miter"/>
  </svg>
</template>

<script setup>
const arcDegrees = 322;
</script>
