<template>
  <fieldset class="player-picker mb-4">
    <legend class="form-label fs-6 mb-2">Spillere ({{ selectedPlayers.length + 1 }}/{{ MAX_PLAYERS }})</legend>

    <ul id="selected-players" class="list-unstyled d-flex flex-wrap gap-2 mb-3">
      <li class="player-chip player-chip-self d-inline-flex align-items-center gap-2">
        <PlayerIcon />
        <span>{{ creatorName }} (dig)</span>
      </li>
      <li
        v-for="player in selectedPlayers"
        :key="player.id"
        class="player-chip selected-player d-inline-flex align-items-center gap-2"
      >
        <PlayerIcon />
        <span>{{ player.username }}</span>
        <button
          type="button"
          class="remove-player"
          :aria-label="`Fjern ${player.username}`"
          @click="removePlayer(player.id)"
        >
          &times;
        </button>
      </li>
    </ul>

    <p v-if="isLoading" class="form-description mb-0">Henter spillere...</p>
    <p v-else-if="loadError" class="form-error mb-0" role="alert">{{ loadError }}</p>
    <p v-else-if="users.length === 0" class="form-description mb-0">
      Der er ingen andre registrerede spillere endnu.
    </p>
    <p v-else-if="isFull" id="players-full" class="form-description mb-0">
      Et spil kan højst have {{ MAX_PLAYERS }} spillere. Fjern en spiller for at vælge en anden.
    </p>
    <div v-else class="input-group">
      <label class="visually-hidden" for="player-select">Vælg en medspiller</label>
      <select id="player-select" v-model="chosenId" class="form-select" :disabled="availablePlayers.length === 0">
        <option :value="null" disabled>
          {{ availablePlayers.length === 0 ? 'Alle spillere er tilføjet' : 'Vælg en medspiller' }}
        </option>
        <option v-for="user in availablePlayers" :key="user.id" :value="user.id">{{ user.username }}</option>
      </select>
      <button id="add-player" type="button" class="btn rollplay-button" :disabled="chosenId === null" @click="addPlayer">
        Tilføj
      </button>
    </div>
  </fieldset>
</template>

<script setup>
import { computed, ref } from 'vue';
import { MAX_PLAYERS } from '../../game/rolls.js';
import PlayerIcon from '../icons/PlayerIcon.vue';

const props = defineProps({
  users: { type: Array, default: () => [] },
  creatorName: { type: String, required: true },
  isLoading: { type: Boolean, default: false },
  loadError: { type: String, default: '' },
});

const playerIds = defineModel({ type: Array, default: () => [] });
const chosenId = ref(null);

const selectedPlayers = computed(() =>
  playerIds.value.map((id) => props.users.find((user) => user.id === id)).filter(Boolean),
);
const isFull = computed(() => playerIds.value.length + 1 >= MAX_PLAYERS);
const availablePlayers = computed(() => props.users.filter((user) => !playerIds.value.includes(user.id)));

function addPlayer() {
  if (chosenId.value !== null && !isFull.value && !playerIds.value.includes(chosenId.value)) {
    playerIds.value = [...playerIds.value, chosenId.value];
  }
  chosenId.value = null;
}

function removePlayer(id) {
  playerIds.value = playerIds.value.filter((playerId) => playerId !== id);
}
</script>

<style scoped>
.player-picker {
  margin: 0;
  padding: 0;
  border: 0;
}

.player-chip {
  padding: 0.35rem 0.75rem;
  border: 1px solid var(--rp-border);
  border-radius: 999px;
  background: #202b23;
  color: var(--rp-text);
  font-weight: 600;
}

.player-chip-self {
  border-color: var(--rp-accent);
}

.remove-player {
  padding: 0 0.2rem;
  border: 0;
  background: transparent;
  color: var(--rp-muted);
  font-size: 1.1rem;
  line-height: 1;
}

.remove-player:hover,
.remove-player:focus-visible {
  color: var(--rp-error);
}

.input-group .rollplay-button {
  padding: 0.375rem 1rem;
  border-radius: 0 0.75rem 0.75rem 0;
}
</style>
