<template>
  <section class="rollplay-card card">
    <div class="card-body p-4 p-md-5">
      <p class="form-eyebrow text-uppercase small fw-semibold mb-2">Brugerprofil</p>
      <h2 class="h3 mb-2">Log ind</h2>
      <p class="form-description mb-4">Log ind med dit brugernavn og din adgangskode.</p>

      <form novalidate @submit.prevent="submit">
        <p v-if="error" id="login-error" class="form-error mb-3" role="alert">{{ error }}</p>
        <div class="mb-3">
          <label class="form-label" for="login-username">Brugernavn</label>
          <input
            id="login-username"
            v-model="username"
            class="form-control"
            type="text"
            autocomplete="username"
            :maxlength="USERNAME_MAX_LENGTH"
            :disabled="isSubmitting"
          >
        </div>
        <div class="mb-4">
          <label class="form-label" for="login-password">Adgangskode</label>
          <input
            id="login-password"
            v-model="password"
            class="form-control"
            type="password"
            autocomplete="current-password"
            :disabled="isSubmitting"
          >
        </div>
        <div class="d-grid">
          <button id="login-submit" class="btn rollplay-button" type="submit" :disabled="isSubmitting">
            {{ isSubmitting ? 'Logger ind...' : 'Log ind' }}
          </button>
        </div>
      </form>

      <p class="form-description mt-4 mb-0 text-center">
        Ny spiller?
        <RouterLink id="login-register-link" class="form-link" to="/register">Opret en profil</RouterLink>
      </p>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue';
import { USERNAME_MAX_LENGTH } from '../../api/auth.js';

defineProps({
  isSubmitting: { type: Boolean, default: false },
  error: { type: String, default: '' },
});

const emit = defineEmits(['submit']);
const username = ref('');
const password = ref('');

function submit() {
  emit('submit', { username: username.value, password: password.value });
}
</script>

<style scoped>
.form-link {
  color: var(--rp-accent);
  font-weight: 600;
}

.form-link:hover,
.form-link:focus-visible {
  color: var(--rp-accent-light);
}
</style>
