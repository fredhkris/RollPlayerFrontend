<template>
  <main class="rollplay-page container-fluid min-vh-100 px-3 py-4 py-md-5">
    <PageHeader title="Nyt spil" />
    <div class="row justify-content-center">
      <div class="col-12 col-md-8 col-lg-6">
        <CreateGameForm
          :is-submitting="isSubmitting"
          :error="error"
          :users="users"
          :users-loading="usersLoading"
          :users-error="usersError"
          :creator-name="username"
          @submit="submitGame"
        />
      </div>
    </div>
  </main>
</template>

<script setup>
import { onMounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { ApiError } from '../api/client.js';
import { createGame } from '../api/diceGames.js';
import { getUsers } from '../api/users.js';
import { useSession } from '../auth/useSession.js';
import CreateGameForm from '../components/game/CreateGameForm.vue';
import PageHeader from '../components/layout/PageHeader.vue';
import { prepareWinnerJingle } from '../game/jingle.js';
import { gameRoomLocation } from '../router/gameRoomLocation.js';

const router = useRouter();
const route = useRoute();
const { token, username, endSession } = useSession();
const isSubmitting = ref(false);
const error = ref('');
const users = ref([]);
const usersLoading = ref(true);
const usersError = ref('');

onMounted(async () => {
  try {
    users.value = await getUsers(token.value);
  } catch (e) {
    if (!sendToLoginIfUnauthorized(e)) {
      usersError.value = 'Kunne ikke hente spillere. ' + e.message;
    }
  } finally {
    usersLoading.value = false;
  }
});

function sendToLoginIfUnauthorized(e) {
  if (e instanceof ApiError && e.status === 401) {
    endSession();
    router.push({ name: 'login', query: { redirect: route.fullPath } });
    return true;
  }
  return false;
}

async function submitGame(settings) {
  prepareWinnerJingle().catch((audioError) => {
    console.error('Kunne ikke klargøre vinderjingle.', audioError);
  });
  isSubmitting.value = true;
  error.value = '';

  try {
    const game = await createGame(settings, token.value);

    router.push(gameRoomLocation(game.id, settings));
  } catch (e) {
    if (!sendToLoginIfUnauthorized(e)) {
      error.value = e instanceof ApiError && e.status === 400 && e.detail ? e.detail : e.message;
    }
  } finally {
    isSubmitting.value = false;
  }
}
</script>
