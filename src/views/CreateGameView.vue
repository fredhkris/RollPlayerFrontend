<template>
  <main class="container py-5">
    <RouterLink class="btn btn-link px-0 mb-3" to="/">Tilbage til forsiden</RouterLink>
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
