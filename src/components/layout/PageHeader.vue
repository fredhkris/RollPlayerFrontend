<template>
  <header class="page-header d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-3 mb-4 mb-lg-5">
    <div class="d-flex align-items-center gap-3">
      <RouterLink class="logo-link" to="/" aria-label="Til forsiden">
        <LogoMark />
      </RouterLink>
      <div>
        <p class="eyebrow text-uppercase fw-semibold mb-2">RollPlay · Terningespil</p>
        <h1 class="h2 fw-bold mb-0">{{ title }}</h1>
      </div>
    </div>
    <div class="d-flex flex-wrap align-items-center gap-3">
      <slot />
      <RouterLink class="back-link d-inline-flex align-items-center gap-2" to="/">
        <ArrowIcon direction="left" />
        Tilbage til forsiden
      </RouterLink>
      <!-- ms-auto keeps the badge on the right when it wraps to its own line on small screens -->
      <UserBadge class="ms-auto" />
    </div>
  </header>
</template>

<script setup>
import ArrowIcon from '../icons/ArrowIcon.vue';
import LogoMark from './LogoMark.vue';
import UserBadge from './UserBadge.vue';

defineProps({
  title: { type: String, required: true },
});
</script>

<style scoped>
.page-header {
  max-width: 100rem;
  margin-right: auto;
  margin-left: auto;
}

.logo-link {
  display: inline-flex;
  flex: 0 0 auto;
  border-radius: 1rem;
  text-decoration: none;
}

.logo-link:focus-visible {
  outline: 2px solid var(--rp-accent);
  outline-offset: 0.35rem;
}

.eyebrow {
  color: var(--rp-accent);
  font-size: 0.72rem;
  letter-spacing: 0.12em;
}

.back-link {
  color: var(--rp-accent);
  font-weight: 600;
  text-decoration: none;
  transition: color 160ms ease, transform 160ms ease;
}

.back-link:hover,
.back-link:focus-visible {
  color: var(--rp-accent-light);
  transform: translateX(-2px);
}
</style>
