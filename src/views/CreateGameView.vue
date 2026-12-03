<template>
  <main class="create-game-page container-fluid min-vh-100 px-3 py-4 py-md-5">
    <header class="create-game-header d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-3 mb-4 mb-lg-5">
      <div>
        <p class="create-eyebrow text-uppercase fw-semibold mb-2">RollPlay · Terningespil</p>
        <h1 class="h2 fw-bold mb-0">Nyt spil</h1>
      </div>
      <RouterLink class="back-link d-inline-flex align-items-center gap-2" to="/">
        <svg width="17" height="17" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M 14 8 H 3 M 7 4 L 3 8 L 7 12" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        Tilbage til forsiden
      </RouterLink>
    </header>
    <div class="row justify-content-center">
      <div class="col-12 col-md-8 col-lg-6">
        <CreateGameForm :is-submitting="isSubmitting" :error="error" @submit="submitGame" />
      </div>
    </div>
  </main>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { createGame } from '../api/diceGames.js';
import CreateGameForm from '../components/game/CreateGameForm.vue';

const router = useRouter();
const isSubmitting = ref(false);
const error = ref('');

async function submitGame() {
  isSubmitting.value = true;
  error.value = '';

  try {
    const game = await createGame({
      players: [],
      numberOfDice: [{ sides: 6 }],
      currentplayerId: 0,
      createdAt: new Date().toISOString(),
    });
    router.push({ name: 'game-room', params: { gameId: game.id } });
  } catch (e) {
    error.value = e.message;
  } finally {
    isSubmitting.value = false;
  }
}
</script>

<style scoped>
.create-game-page {
  background:
    radial-gradient(ellipse at 12% 0, rgba(255, 193, 7, 0.1), transparent 28rem),
    radial-gradient(ellipse at 88% 8%, rgba(71, 126, 84, 0.18), transparent 32rem),
    radial-gradient(ellipse at 50% 85%, rgba(13, 202, 240, 0.08), transparent 35rem),
    #101713;
  color: #f0f4ef;
}

.create-game-header {
  max-width: 100rem;
  margin-right: auto;
  margin-left: auto;
}

.create-eyebrow {
  color: #a8c8ad;
  font-size: 0.72rem;
  letter-spacing: 0.12em;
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
