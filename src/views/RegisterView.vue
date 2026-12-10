<template>
  <main class="rollplay-page container-fluid min-vh-100 px-3 py-4 py-md-5">
    <PageHeader title="Ny bruger" />
    <div class="row justify-content-center">
      <div class="col-12 col-md-8 col-lg-5">
        <RegisterForm
          :is-submitting="isSubmitting"
          :error="error"
          :success-message="successMessage"
          @submit="submitRegistration"
        />
        <p v-if="successMessage" class="text-center mt-3 mb-0">
          <RouterLink id="register-login-link" class="btn rollplay-button" to="/login">Log ind</RouterLink>
        </p>
      </div>
    </div>
  </main>
</template>

<script setup>
import { ref } from 'vue';
import { registerUser, USERNAME_MAX_LENGTH } from '../api/auth.js';
import { ApiError } from '../api/client.js';
import RegisterForm from '../components/auth/RegisterForm.vue';
import PageHeader from '../components/layout/PageHeader.vue';

const isSubmitting = ref(false);
const error = ref('');
const successMessage = ref('');

async function submitRegistration({ username, password }) {
  error.value = '';
  successMessage.value = '';

  // Same checks as the API, so the player gets the message without a round trip
  if (!username.trim() || !password.trim()) {
    error.value = 'Brugernavn og adgangskode skal udfyldes.';
    return;
  }

  if (username.trim().length > USERNAME_MAX_LENGTH) {
    error.value = `Brugernavnet må højst være ${USERNAME_MAX_LENGTH} tegn.`;
    return;
  }

  isSubmitting.value = true;

  try {
    const profile = await registerUser({ username, password });

    successMessage.value = `${profile.message} Velkommen, ${profile.username}!`;
  } catch (e) {
    const isApiValidationMessage = e instanceof ApiError && e.status === 400 && e.detail;

    error.value = isApiValidationMessage ? e.detail : e.message;
  } finally {
    isSubmitting.value = false;
  }
}
</script>
