<template>
  <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
    <mask :id="pipHolesId">
      <rect width="16" height="16" fill="white"/>
      <circle v-for="pip in pips" :key="`${pip.x}-${pip.y}`" :cx="pip.x" :cy="pip.y" :r="pip.radius" fill="black"/>
    </mask>
    <rect class="die" x="1.5" y="1.5" width="13" height="13" rx="1.5" fill="currentColor" :mask="`url(#${pipHolesId})`"/>
  </svg>
</template>

<script setup>
import { useId } from 'vue';

const pipHolesId = useId();
const pips = [
  { x: 6, y: 4.5, radius: 1.5 },
  { x: 8, y: 7, radius: 1 },
  { x: 11.5, y: 10, radius: 1.5 },
];
</script>
