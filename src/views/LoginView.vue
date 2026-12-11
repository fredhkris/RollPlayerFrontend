<template>
  <main class="rollplay-page container-fluid min-vh-100 px-3 py-4 py-md-5">
    <PageHeader title="Velkommen tilbage" />
    <div class="row justify-content-center">
      <div class="col-12 col-md-8 col-lg-5">
        <LoginForm :is-submitting="isSubmitting" :error="error" @submit="submitLogin" />
      </div>
    </div>
  </main>
</template>

<script setup>
import { ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { loginUser } from '../api/auth.js';
import { ApiError } from '../api/client.js';
import { useSession } from '../auth/useSession.js';
import LoginForm from '../components/auth/LoginForm.vue';
import PageHeader from '../components/layout/PageHeader.vue';

const router = useRouter();
const route = useRoute();
const { startSession } = useSession();
const isSubmitting = ref(false);
const error = ref('');

async function submitLogin({ username, password }) {
  error.value = '';

  // Empty fields are rejected here, without calling the API
  if (!username.trim() || !password.trim()) {
    error.value = 'Brugernavn og adgangskode skal udfyldes.';
    return;
  }

  isSubmitting.value = true;

  try {
    const result = await loginUser({ username, password });

    startSession({ token: result.token, username: result.username });
    await router.push(redirectTarget());
  } catch (e) {
    // 400 and 401 carry the API's own Danish message ("Forkert brugernavn eller adgangskode")
    const hasApiMessage = e instanceof ApiError && (e.status === 400 || e.status === 401) && e.detail;

    error.value = hasApiMessage ? e.detail : e.message;
  } finally {
    isSubmitting.value = false;
  }
}

function redirectTarget() {
  const redirect = route.query.redirect;
  return typeof redirect === 'string' && redirect.startsWith('/') && !redirect.startsWith('//')
    ? redirect
    : { name: 'home' };
}
</script>
