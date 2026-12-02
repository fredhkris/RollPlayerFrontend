<template>
  <GameLobbyView v-if="currentView === 'home'" @create-game="currentView = 'create'" />
  <main v-else-if="currentView === 'create'">
    <div class="container pt-3">
      <button class="btn btn-link px-0" type="button" @click="currentView = 'home'">
        Tilbage til forsiden
      </button>
    </div>
    <CreateGameForm
      :is-submitting="isCreatingGame"
      :error="createGameError"
      @create="createGame"
    />
  </main>
  <GameRoomView v-else :game-id="createdGameId" />
</template>

<script setup>
import { ref } from 'vue';
import CreateGameForm from './components/game/CreateGameForm.vue';
import GameLobbyView from './views/GameLobbyView.vue';
import GameRoomView from './views/GameRoomView.vue';

const currentView = ref('home');
const isCreatingGame = ref(false);
const createGameError = ref('');
const createdGameId = ref(null);
const apiBaseUrl = import.meta.env.VITE_API_URL ?? '';

async function createGame(game) {
  isCreatingGame.value = true;
  createGameError.value = '';

  try {
    const response = await fetch(`${apiBaseUrl}/api/DiceGame`, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(game),
    });

    if (!response.ok) {
      const detail = await readErrorDetail(response);
      throw new Error(
        detail
          ? `Kunne ikke oprette spillet (HTTP ${response.status}): ${detail}`
          : `Kunne ikke oprette spillet (HTTP ${response.status}).`,
      );
    }

    const createdGame = await response.json();
    if (!Number.isInteger(createdGame?.id)) {
      throw new Error('API-svaret indeholder ikke et gyldigt spil-id.');
    }

    createdGameId.value = createdGame.id;
    currentView.value = 'game';
  } catch (error) {
    createGameError.value = error instanceof Error
      ? error.message
      : 'Der opstod en fejl ved oprettelse af spillet.';
  } finally {
    isCreatingGame.value = false;
  }
}

async function readErrorDetail(response) {
  const body = (await response.text()).trim();
  if (!body) {
    return '';
  }

  try {
    const parsedBody = JSON.parse(body);
    if (typeof parsedBody === 'string') {
      return parsedBody;
    }

    const details = [parsedBody?.message, parsedBody?.detail, parsedBody?.title];
    return details.find((detail) => typeof detail === 'string') ?? body;
  } catch {
    return body;
  }
}
</script>
