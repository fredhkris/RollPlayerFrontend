<template>
  <main class="rollplay-page container-fluid min-vh-100 px-3 py-4 py-md-5">
    <PageHeader title="Nyt spil" />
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
import PageHeader from '../components/layout/PageHeader.vue';
import { prepareWinnerJingle } from '../game/jingle.js';
import { gameRoomLocation } from '../router/gameRoomLocation.js';

const router = useRouter();
const isSubmitting = ref(false);
const error = ref('');

async function submitGame(settings) {
  prepareWinnerJingle().catch((audioError) => {
    console.error('Kunne ikke klargøre vinderjingle.', audioError);
  });
  isSubmitting.value = true;
  error.value = '';

  try {
    const game = await createGame(settings);

    router.push(gameRoomLocation(game.id, settings));
  } catch (e) {
    error.value = e.message;
  } finally {
    isSubmitting.value = false;
  }
}
</script>
