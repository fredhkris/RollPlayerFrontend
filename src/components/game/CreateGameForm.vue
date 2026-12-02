<template>
  <main class="container py-5">
    <div class="row justify-content-center">
      <div class="col-12 col-md-8 col-lg-6">
        <section class="card border-0 shadow-sm">
          <div class="card-body p-4 p-md-5">
            <p class="text-uppercase text-secondary small fw-semibold mb-2">Terningespil</p>
            <h1 class="h3 mb-2">Opret nyt spil</h1>
            <p class="text-secondary mb-4">
              Start et spil med standardindstillingerne.
            </p>

            <form @submit.prevent="submitGame">
              <p v-if="error" class="text-danger mb-3" role="alert">{{ error }}</p>
              <div class="d-grid">
                <button class="btn btn-primary" type="submit" :disabled="isSubmitting">
                  {{ isSubmitting ? 'Opretter spil...' : 'Opret spil' }}
                </button>
              </div>
            </form>
          </div>
        </section>
      </div>
    </div>
  </main>
</template>

<script setup>
defineProps({
  isSubmitting: {
    type: Boolean,
    default: false,
  },
  error: {
    type: String,
    default: '',
  },
});

const emit = defineEmits(['create']);

function submitGame() {
  emit('create', {
    players: [],
    numberOfDice: [{ sides: 6 }],
    currentplayerId: 0,
    createdAt: new Date().toISOString(),
  });
}
</script>
