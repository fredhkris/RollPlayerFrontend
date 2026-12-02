<template>
  <main class="container min-vh-100 d-flex align-items-center py-5">
    <div class="row justify-content-center w-100">
      <section class="col-12 col-md-8 col-lg-6 text-center">
        <p class="text-uppercase text-secondary small fw-semibold mb-2">Terningespil</p>
        <h1 class="display-5 fw-semibold mb-3">Velkommen til Roll Player</h1>
        <p class="lead text-secondary mb-4">
          Opret et nyt spil, og inviter dine medspillere.
        </p>
        <button class="btn btn-primary btn-lg" type="button" @click="$emit('create-game')">
          Opret nyt spil
        </button>
      </section>
    </div>
  </main>
</template>

<script setup>
defineEmits(['create-game']);
</script>
