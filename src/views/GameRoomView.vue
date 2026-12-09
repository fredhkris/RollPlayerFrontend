<template>
  <GameRoom v-if="settings" :game-id="gameId" v-bind="settings" />
  <main v-else class="rollplay-page container-fluid min-vh-100 px-3 py-4 py-md-5">
    <PageHeader title="Spilrum" />
    <p v-if="loadError" class="load-error text-center" role="alert">{{ loadError }}</p>
    <p v-else class="loading-text text-center">Henter spillet...</p>
  </main>
</template>

<script setup>
import { onMounted, ref } from 'vue';
import { ApiError } from '../api/client.js';
import { getGameSettings } from '../api/diceGames.js';
import GameRoom from '../components/game/GameRoom.vue';
import PageHeader from '../components/layout/PageHeader.vue';

const props = defineProps({
  gameId: { type: Number, required: true },
});

const settings = ref(null);
const loadError = ref('');

onMounted(async () => {
  try {
    settings.value = await getGameSettings(props.gameId);
  } catch (e) {
    const isMissingGame = e instanceof ApiError && e.status === 404;

    loadError.value = isMissingGame ? `Spil ${props.gameId} findes ikke.` : e.message;
  }
});
</script>

<style scoped>
.loading-text {
  color: var(--rp-muted);
}

.load-error {
  color: var(--rp-error);
}
</style>
