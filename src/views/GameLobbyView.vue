<template>
  <main class="rollplay-page container-fluid min-vh-100 d-flex align-items-center justify-content-center px-3 py-5">
    <div class="row justify-content-center w-100">
      <section class="col-12 col-md-8 col-lg-6 lobby-content text-center">
        <LogoMark large class="mb-4" />
        <p class="lobby-eyebrow text-uppercase small fw-semibold mb-2">Terningespil</p>
        <h1 class="display-5 fw-bold mb-3">Velkommen til RollPlay</h1>
        <p class="lobby-description lead mb-4">Opret et nyt spil, og inviter dine medspillere.</p>
        <RouterLink class="btn rollplay-button lobby-cta d-inline-flex align-items-center gap-2" to="/games/new">
          Opret nyt spil
          <ArrowIcon direction="right" :size="18" />
        </RouterLink>
        <p class="lobby-register mt-4 mb-0">
          Ny spiller?
          <RouterLink id="lobby-register-link" class="lobby-register-link" to="/register">Opret en profil</RouterLink>
        </p>
      </section>
    </div>
  </main>
</template>

<script setup>
import ArrowIcon from '../components/icons/ArrowIcon.vue';
import LogoMark from '../components/layout/LogoMark.vue';
</script>

<style scoped>
.lobby-content {
  padding: 3rem 2rem;
  border: 1px solid var(--rp-border);
  border-radius: 1.5rem;
  background: linear-gradient(145deg, rgba(29, 39, 31, 0.92), rgba(22, 30, 24, 0.9));
  box-shadow: 0 1.25rem 3rem rgba(0, 0, 0, 0.24);
}

.lobby-eyebrow {
  color: var(--rp-accent);
  letter-spacing: 0.14em;
}

.lobby-description {
  color: var(--rp-muted);
}

.lobby-cta {
  padding: 0.5rem 1rem;
  border-radius: 0.85rem;
  font-size: 1.25rem;
}

.lobby-register {
  color: var(--rp-muted);
}

.lobby-register-link {
  color: var(--rp-accent);
  font-weight: 600;
}

.lobby-register-link:hover,
.lobby-register-link:focus-visible {
  color: var(--rp-accent-light);
}

@media (max-width: 575.98px) {
  .lobby-content {
    padding: 2.5rem 1.25rem;
  }
}
</style>
