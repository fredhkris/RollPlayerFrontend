<template>
  <main class="register-page container-fluid min-vh-100 px-3 py-4 py-md-5">
    <header class="register-header d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-3 mb-4 mb-lg-5">
      <div class="d-flex align-items-center gap-3">
        <RouterLink class="register-logo-link" to="/" aria-label="Til forsiden">
          <span class="register-mark d-inline-flex align-items-center justify-content-center rounded-4" aria-hidden="true">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
              <rect x="3.8" y="3.8" width="16.4" height="16.4" rx="1.4" fill="currentColor"/>
              <circle cx="8" cy="8" r="1.25" fill="#285b3e"/>
              <circle cx="16" cy="8" r="1.25" fill="#285b3e"/>
              <circle cx="12" cy="12" r="1.25" fill="#285b3e"/>
              <circle cx="8" cy="16" r="1.25" fill="#285b3e"/>
              <circle cx="16" cy="16" r="1.25" fill="#285b3e"/>
            </svg>
          </span>
        </RouterLink>
        <div>
          <p class="register-eyebrow text-uppercase fw-semibold mb-2">RollPlay · Terningespil</p>
          <h1 class="h2 fw-bold mb-0">Ny bruger</h1>
        </div>
      </div>
      <RouterLink class="back-link d-inline-flex align-items-center gap-2" to="/">
        <svg width="17" height="17" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M 14 8 H 3 M 7 4 L 3 8 L 7 12" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        Tilbage til forsiden
      </RouterLink>
    </header>
    <div class="row justify-content-center">
      <div class="col-12 col-md-8 col-lg-5">
        <RegisterForm
          :is-submitting="isSubmitting"
          :error="error"
          :success-message="successMessage"
          @submit="submitRegistration"
        />
      </div>
    </div>
  </main>
</template>

<script setup>
import { ref } from 'vue';
import { registerUser, USERNAME_MAX_LENGTH } from '../api/auth.js';
import { ApiError } from '../api/client.js';
import RegisterForm from '../components/auth/RegisterForm.vue';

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
    // A 400 carries the API's own message, such as a taken username
    error.value = e instanceof ApiError && e.status === 400 && e.detail ? e.detail : e.message;
  } finally {
    isSubmitting.value = false;
  }
}
</script>

<style scoped>
.register-page {
  background:
    radial-gradient(ellipse at 12% 0, rgba(255, 193, 7, 0.1), transparent 28rem),
    radial-gradient(ellipse at 88% 8%, rgba(71, 126, 84, 0.18), transparent 32rem),
    radial-gradient(ellipse at 50% 85%, rgba(13, 202, 240, 0.08), transparent 35rem),
    #101713;
  color: #f0f4ef;
}

.register-header {
  max-width: 100rem;
  margin-right: auto;
  margin-left: auto;
}

.register-eyebrow {
  color: #a8c8ad;
  font-size: 0.72rem;
  letter-spacing: 0.12em;
}

.register-mark {
  width: 3.5rem;
  height: 3.5rem;
  flex: 0 0 auto;
  background: linear-gradient(145deg, #4f8d63, #326347);
  box-shadow: 0 0.65rem 1.3rem rgba(48, 101, 63, 0.28);
  color: #fff;
  transform: rotate(-5deg);
}

.register-mark svg {
  transform: rotate(5deg);
}

.register-logo-link {
  display: inline-flex;
  flex: 0 0 auto;
  border-radius: 1rem;
  text-decoration: none;
}

.register-logo-link:focus-visible {
  outline: 2px solid #a8c8ad;
  outline-offset: 0.35rem;
}

.back-link {
  color: #a8c8ad;
  font-weight: 600;
  text-decoration: none;
  transition: color 160ms ease, transform 160ms ease;
}

.back-link:hover,
.back-link:focus-visible {
  color: #dce9de;
  transform: translateX(-2px);
}
</style>
