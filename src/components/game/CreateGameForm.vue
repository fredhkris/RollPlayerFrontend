<template>
  <main class="container py-5">
    <div class="row justify-content-center">
      <div class="col-12 col-md-8 col-lg-6">
        <section class="card border-0 shadow-sm">
          <div class="card-body p-4 p-md-5">
            <p class="text-uppercase text-secondary small fw-semibold mb-2">Terningespil</p>
            <h1 class="h3 mb-2">Opret nyt spil</h1>
            <p class="text-secondary mb-4">
              Vælg spiltype, antal terninger og eventuelle medspillere.
            </p>

            <form @submit.prevent="submitGame">
              <div class="mb-3">
                <label class="form-label fw-medium" for="game-type">Spiltype</label>
                <select id="game-type" v-model="gameType" class="form-select">
                  <option value="Custom">Custom</option>
                </select>
              </div>

              <div class="mb-4">
                <label class="form-label fw-medium" for="dice-count">Antal terninger</label>
                <select id="dice-count" v-model="diceCount" class="form-select">
                  <option v-for="count in 6" :key="count" :value="String(count)">
                    {{ count }} {{ count === 1 ? 'terning' : 'terninger' }}
                  </option>
                </select>
              </div>

              <div class="d-flex align-items-center justify-content-between mb-2">
                <label class="form-label fw-medium mb-0">Medspillere</label>
                <span class="text-secondary small">{{ players.length }}/2</span>
              </div>
              <p class="form-text mt-0 mb-3">
                Indtast brugernavnet på oprettede spillere. Konti valideres ikke i prototypen.
              </p>

              <div
                v-for="(player, index) in players"
                :key="player.id"
                class="input-group mb-2"
              >
                <label class="visually-hidden" :for="`player-${player.id}`">
                  Medspiller {{ index + 1 }} brugernavn
                </label>
                <input
                  :id="`player-${player.id}`"
                  v-model.trim="player.username"
                  class="form-control"
                  type="text"
                  name="players"
                  autocomplete="username"
                  placeholder="Indtast brugernavn"
                  required
                >
                <button
                  class="btn btn-outline-secondary"
                  type="button"
                  :aria-label="`Fjern medspiller ${index + 1}`"
                  @click="removePlayer(player.id)"
                >
                  Fjern
                </button>
              </div>

              <button
                v-if="players.length < 2"
                class="btn btn-outline-primary btn-sm mt-2"
                type="button"
                @click="addPlayer"
              >
                + Tilføj spiller
              </button>

              <div class="d-grid mt-4">
                <button class="btn btn-primary" type="submit">Opret spil</button>
              </div>
            </form>
          </div>
        </section>
      </div>
    </div>
  </main>
</template>

<script setup>
import { ref } from 'vue';

const emit = defineEmits(['create']);
const gameType = ref('Custom');
const diceCount = ref('1');
const players = ref([]);
let nextPlayerId = 1;

function addPlayer() {
  if (players.value.length < 2) {
    players.value.push({ id: nextPlayerId++, username: '' });
  }
}

function removePlayer(id) {
  players.value = players.value.filter((player) => player.id !== id);
}

function submitGame() {
  emit('create', {
    gameType: gameType.value,
    diceCount: Number(diceCount.value),
    players: players.value.map((player) => player.username.trim()),
  });
}
</script>
