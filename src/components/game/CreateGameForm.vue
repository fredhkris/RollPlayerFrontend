<template>
  <section class="card border-0 shadow-sm">
    <div class="card-body p-4 p-md-5">
      <p class="text-uppercase text-secondary small fw-semibold mb-2">Terningespil</p>
      <h1 class="h3 mb-2">Opret nyt spil</h1>
      <p class="text-secondary mb-4">Start et spil med standardindstillingerne.</p>

      <form @submit.prevent="$emit('submit')">
        <p v-if="error" class="text-danger mb-3" role="alert">{{ error }}</p>
        <div class="d-grid">
          <button class="btn btn-primary" type="submit" :disabled="isSubmitting">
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
