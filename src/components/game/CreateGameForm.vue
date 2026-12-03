<template>
  <section class="create-game-card card">
    <div class="card-body p-4 p-md-5">
      <span class="form-mark d-inline-flex align-items-center justify-content-center rounded-3 mb-3" aria-hidden="true">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <rect x="3.8" y="3.8" width="16.4" height="16.4" rx="1.4" fill="currentColor"/>
          <circle cx="8" cy="8" r="1.25" fill="#285b3e"/>
          <circle cx="16" cy="8" r="1.25" fill="#285b3e"/>
          <circle cx="12" cy="12" r="1.25" fill="#285b3e"/>
          <circle cx="8" cy="16" r="1.25" fill="#285b3e"/>
          <circle cx="16" cy="16" r="1.25" fill="#285b3e"/>
        </svg>
      </span>
      <p class="form-eyebrow text-uppercase small fw-semibold mb-2">Terningespil</p>
      <h2 class="h3 mb-2">Opret nyt spil</h2>
      <p class="form-description mb-4">Start et spil med standardindstillingerne.</p>

      <form @submit.prevent="$emit('submit')">
        <p v-if="error" class="form-error mb-3" role="alert">{{ error }}</p>
        <div class="d-grid">
          <button class="btn create-submit" type="submit" :disabled="isSubmitting">
            {{ isSubmitting ? 'Opretter spil...' : 'Opret spil' }}
          </button>
        </div>
      </form>
    </div>
  </section>
</template>

<script setup>
defineProps({
  isSubmitting: { type: Boolean, default: false },
  error: { type: String, default: '' },
});

defineEmits(['submit']);
</script>

<style scoped>
.create-game-card {
  overflow: hidden;
  border: 1px solid rgba(132, 174, 139, 0.16);
  border-radius: 1.25rem;
  background: linear-gradient(155deg, #1d271f, #171f19);
  box-shadow: 0 1rem 2.5rem rgba(0, 0, 0, 0.24);
  color: #f4f2fb;
}

.form-mark {
  width: 2.75rem;
  height: 2.75rem;
  background: linear-gradient(145deg, #4f8d63, #326347);
  box-shadow: 0 0.5rem 1.2rem rgba(48, 101, 63, 0.28);
  color: #fff;
}

.form-eyebrow {
  color: #a8c8ad;
  letter-spacing: 0.12em;
}

.form-description {
  color: #aaa7bb;
}

.form-error {
  color: #ff8793;
}

.create-submit {
  padding: 0.75rem 1rem;
  border: 1px solid #6f9c78;
  border-radius: 0.75rem;
  background: linear-gradient(110deg, #34734d, #285b3e);
  box-shadow: 0 0.5rem 1.25rem rgba(38, 91, 56, 0.24);
  color: #fff;
  font-weight: 600;
  transition: transform 160ms ease, box-shadow 160ms ease;
}

.create-submit:hover:not(:disabled),
.create-submit:focus-visible {
  border-color: #a8c8ad;
  background: linear-gradient(110deg, #40845a, #306b47);
  box-shadow: 0 0.75rem 1.5rem rgba(38, 91, 56, 0.32);
  color: #fff;
  transform: translateY(-2px);
}

.create-submit:disabled {
  border-color: #536b58;
  background: #34463a;
  color: #bac8bc;
  opacity: 0.8;
}
</style>
