<template>
  <section class="register-card card">
    <div class="card-body p-4 p-md-5">
      <p class="form-eyebrow text-uppercase small fw-semibold mb-2">Brugerprofil</p>
      <h2 class="h3 mb-2">Opret profil</h2>
      <p class="form-description mb-4">Vælg et unikt brugernavn og en adgangskode.</p>

      <form novalidate @submit.prevent="submit">
        <p v-if="error" id="register-error" class="form-error mb-3" role="alert">{{ error }}</p>
        <p v-if="successMessage" id="register-success" class="form-success mb-3" role="status">
          {{ successMessage }}
        </p>
        <div class="mb-3">
          <label class="form-label" for="register-username">Brugernavn</label>
          <input
            id="register-username"
            v-model="username"
            class="form-control"
            type="text"
            autocomplete="username"
            :maxlength="USERNAME_MAX_LENGTH"
            :disabled="isSubmitting"
          >
        </div>
        <div class="mb-4">
          <label class="form-label" for="register-password">Adgangskode</label>
          <input
            id="register-password"
            v-model="password"
            class="form-control"
            type="password"
            autocomplete="new-password"
            :disabled="isSubmitting"
          >
        </div>
        <div class="d-grid">
          <button id="register-submit" class="btn register-submit" type="submit" :disabled="isSubmitting">
            {{ isSubmitting ? 'Opretter profil...' : 'Opret profil' }}
          </button>
        </div>
      </form>
    </div>
  </section>
</template>

<script setup>
import { ref, watch } from 'vue';
import { USERNAME_MAX_LENGTH } from '../../api/auth.js';

const props = defineProps({
  isSubmitting: { type: Boolean, default: false },
  error: { type: String, default: '' },
  successMessage: { type: String, default: '' },
});

const emit = defineEmits(['submit']);
const username = ref('');
const password = ref('');

// Empty the form once the profile has been created
watch(() => props.successMessage, (message) => {
  if (message) {
    username.value = '';
    password.value = '';
  }
});

function submit() {
  emit('submit', { username: username.value, password: password.value });
}
</script>

<style scoped>
.register-card {
  overflow: hidden;
  border: 1px solid rgba(132, 174, 139, 0.16);
  border-radius: 1.25rem;
  background: linear-gradient(155deg, #1d271f, #171f19);
  box-shadow: 0 1rem 2.5rem rgba(0, 0, 0, 0.24);
  color: #f4f2fb;
}

.form-eyebrow {
  color: #a8c8ad;
  letter-spacing: 0.12em;
}

.form-description {
  color: #aaa7bb;
}

.form-label {
  color: #dce9de;
}

.form-control {
  border-color: rgba(132, 174, 139, 0.3);
  background-color: #202b23;
  color: #f0f4ef;
}

.form-control:focus {
  border-color: #a8c8ad;
  box-shadow: 0 0 0 0.2rem rgba(132, 174, 139, 0.18);
}

.form-error {
  color: #ff8793;
}

.form-success {
  padding: 0.65rem 0.85rem;
  border: 1px solid rgba(132, 174, 139, 0.45);
  border-radius: 0.75rem;
  background: rgba(52, 115, 77, 0.25);
  color: #c9e6cf;
  font-weight: 600;
}

.register-submit {
  padding: 0.75rem 1rem;
  border: 1px solid #6f9c78;
  border-radius: 0.75rem;
  background: linear-gradient(110deg, #34734d, #285b3e);
  box-shadow: 0 0.5rem 1.25rem rgba(38, 91, 56, 0.24);
  color: #fff;
  font-weight: 600;
  transition: transform 160ms ease, box-shadow 160ms ease;
}

.register-submit:hover:not(:disabled),
.register-submit:focus-visible {
  border-color: #a8c8ad;
  background: linear-gradient(110deg, #40845a, #306b47);
  box-shadow: 0 0.75rem 1.5rem rgba(38, 91, 56, 0.32);
  color: #fff;
  transform: translateY(-2px);
}

.register-submit:disabled {
  border-color: #536b58;
  background: #34463a;
  color: #bac8bc;
  opacity: 0.8;
}
</style>
