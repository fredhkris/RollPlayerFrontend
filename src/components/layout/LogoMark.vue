<template>
  <span
    class="logo-mark d-inline-flex align-items-center justify-content-center rounded-4"
    :class="{ 'logo-mark-large': large }"
    aria-hidden="true"
  >
    <DiceLogoIcon :size="large ? 38 : 26" />
  </span>
</template>

<script setup>
import DiceLogoIcon from '../icons/DiceLogoIcon.vue';

defineProps({
  large: { type: Boolean, default: false },
});
</script>

<style scoped>
.logo-mark {
  width: 3.5rem;
  height: 3.5rem;
  flex: 0 0 auto;
  background: linear-gradient(145deg, #4f8d63, #326347);
  color: #fff;
  transform: rotate(-5deg);
}

.logo-mark-large {
  width: 5rem;
  height: 5rem;
}

.logo-mark svg {
  transform: rotate(5deg);
}
</style>
