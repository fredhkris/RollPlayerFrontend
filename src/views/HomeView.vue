<template>
  <main class="rollplay-page container-fluid min-vh-100 d-flex align-items-center justify-content-center px-3 py-5 position-relative">
    <UserBadge class="lobby-user position-absolute" />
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
        <!-- Sign-up is reached from the login page ("Ny spiller? Opret en profil") -->
        <p v-if="!isLoggedIn" class="lobby-register mt-4 mb-0">
          Har du en profil?
          <RouterLink id="lobby-login-link" class="lobby-register-link" to="/login">Log ind</RouterLink>
        </p>
      </section>
    </div>
  </main>
</template>

<script setup>
import { useSession } from '../auth/useSession.js';
import ArrowIcon from '../components/icons/ArrowIcon.vue';
import LogoMark from '../components/layout/LogoMark.vue';
import UserBadge from '../components/layout/UserBadge.vue';

const { isLoggedIn } = useSession();
</script>

<style scoped>
.lobby-user {
  top: 1.25rem;
  right: 1.25rem;
}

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
