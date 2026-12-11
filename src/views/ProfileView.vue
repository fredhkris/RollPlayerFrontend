<template>
  <main class="rollplay-page container-fluid min-vh-100 px-3 py-4 py-md-5">
    <PageHeader title="Min profil" />

    <div class="profile-layout">
      <section class="rollplay-card card mb-4">
        <div class="card-body p-4 d-flex flex-column flex-md-row align-items-md-center gap-4">
          <div class="d-flex align-items-center gap-3 flex-grow-1">
            <span class="profile-avatar d-inline-flex align-items-center justify-content-center rounded-circle" aria-hidden="true">
              <PlayerIcon />
            </span>
            <div>
              <p class="form-eyebrow text-uppercase small fw-semibold mb-1">Brugerprofil</p>
              <h2 id="profile-username" class="h3 mb-0">{{ username }}</h2>
            </div>
          </div>

          <dl id="profile-stats" class="profile-stats d-grid gap-2 mb-0">
            <div class="stat">
              <dt>Spil</dt>
              <dd id="stat-played">{{ stats.played }}</dd>
            </div>
            <div class="stat stat-won">
              <dt>Vundet</dt>
              <dd id="stat-won">{{ stats.won }}</dd>
            </div>
            <div class="stat stat-lost">
              <dt>Tabt</dt>
              <dd id="stat-lost">{{ stats.lost }}</dd>
            </div>
            <div class="stat">
              <dt>Uafgjort</dt>
              <dd id="stat-tied">{{ stats.tied }}</dd>
            </div>
            <div class="stat">
              <dt>Vinderprocent</dt>
              <dd id="stat-win-rate">{{ stats.winRate }}</dd>
            </div>
            <div class="stat">
              <dt>Bedste score</dt>
              <dd id="stat-best-score">{{ stats.bestScore }}</dd>
            </div>
          </dl>
        </div>
      </section>

      <section class="rollplay-card card">
        <div class="card-body p-4">
          <h2 class="h5 mb-3">Tidligere spil</h2>

          <p v-if="isLoading" class="form-description mb-0">Henter spilhistorik...</p>
          <p v-else-if="error" id="history-error" class="form-error mb-0" role="alert">{{ error }}</p>
          <div v-else-if="games.length === 0" id="history-empty" class="form-description">
            <p class="mb-3">Du har ingen afsluttede spil endnu.</p>
            <RouterLink class="btn rollplay-button" :to="{ name: 'create-game' }">Opret nyt spil</RouterLink>
          </div>
          <div v-else class="table-responsive">
            <table id="history-table" class="history-table table mb-0">
              <thead>
                <tr>
                  <th scope="col">Dato</th>
                  <th scope="col">Resultat</th>
                  <th scope="col" class="text-end">Din score</th>
                  <th scope="col">Spillere</th>
                  <th scope="col" class="text-end">Spil-ID</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="game in games" :key="game.gameId" class="history-row">
                  <td class="text-nowrap">{{ formatDate(game.completedAt) }}</td>
                  <td>
                    <span class="outcome-badge" :class="`outcome-${game.outcome}`">{{ OUTCOME_LABELS[game.outcome] }}</span>
                  </td>
                  <td class="text-end fw-bold">{{ game.myScore }}</td>
                  <td>
                    <ul class="list-unstyled d-flex flex-wrap gap-2 mb-0">
                      <li
                        v-for="player in game.players"
                        :key="player.playerNumber"
                        class="history-player"
                        :class="{ 'is-winner': player.username === game.winner, 'is-me': player.username === username }"
                      >
                        {{ player.username }} <span class="history-player-score">{{ player.score }}</span>
                      </li>
                    </ul>
                  </td>
                  <td class="text-end text-muted-rp">{{ game.gameId }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  </main>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { ApiError } from '../api/client.js';
import { getHistory } from '../api/history.js';
import { useSession } from '../auth/useSession.js';
import PlayerIcon from '../components/icons/PlayerIcon.vue';
import PageHeader from '../components/layout/PageHeader.vue';

const OUTCOME_LABELS = { won: 'Vundet', lost: 'Tabt', tied: 'Uafgjort' };

const router = useRouter();
const route = useRoute();
const { username, token, endSession } = useSession();
const history = ref([]);
const isLoading = ref(true);
const error = ref('');

const games = computed(() =>
  history.value.map((game) => ({
    ...game,
    myScore: game.players.find((player) => player.username === username.value)?.score ?? 0,
    outcome: game.winner === null ? 'tied' : game.winner === username.value ? 'won' : 'lost',
  })),
);

const stats = computed(() => {
  const count = (outcome) => games.value.filter((game) => game.outcome === outcome).length;
  const played = games.value.length;
  const won = count('won');

  return {
    played,
    won,
    lost: count('lost'),
    tied: count('tied'),
    winRate: played === 0 ? '–' : `${Math.round((won / played) * 100)} %`,
    bestScore: played === 0 ? '–' : Math.max(...games.value.map((game) => game.myScore)),
  };
});

const dateFormat = new Intl.DateTimeFormat('da-DK', { dateStyle: 'medium', timeStyle: 'short' });

function formatDate(value) {
  return dateFormat.format(new Date(value));
}

onMounted(async () => {
  try {
    history.value = await getHistory(username.value, token.value);
  } catch (e) {
    if (e instanceof ApiError && e.status === 401) {
      endSession();
      router.push({ name: 'login', query: { redirect: route.fullPath } });
      return;
    }
    error.value = 'Kunne ikke hente spilhistorikken. ' + e.message;
  } finally {
    isLoading.value = false;
  }
});
</script>

<style scoped>
.profile-layout {
  max-width: 64rem;
  margin: 0 auto;
}

.profile-avatar {
  flex: 0 0 auto;
  width: 4rem;
  height: 4rem;
  background: linear-gradient(145deg, #4f8d63, #326347);
  color: #fff;
  font-size: 1.6rem;
}

.profile-stats {
  grid-template-columns: repeat(3, minmax(6.5rem, 1fr));
}

.stat {
  padding: 0.6rem 0.8rem;
  border: 1px solid var(--rp-border);
  border-radius: 0.75rem;
  background: #202b23;
}

.stat dt {
  color: var(--rp-muted);
  font-size: 0.75rem;
  font-weight: 600;
}

.stat dd {
  margin: 0;
  color: var(--rp-text);
  font-size: 1.35rem;
  font-weight: 700;
}

.stat-won dd {
  color: #8fd9a0;
}

.stat-lost dd {
  color: var(--rp-error);
}

.history-table {
  --bs-table-bg: transparent;
  --bs-table-color: var(--rp-text);
  --bs-table-border-color: var(--rp-border);
  vertical-align: middle;
}

.history-table th {
  color: var(--rp-accent-light);
  font-size: 0.8rem;
  font-weight: 600;
}

.outcome-badge {
  display: inline-block;
  padding: 0.2rem 0.65rem;
  border-radius: 999px;
  font-size: 0.8rem;
  font-weight: 700;
}

.outcome-won {
  background: #1c3a25;
  color: #8fd9a0;
}

.outcome-lost {
  background: #3a2026;
  color: var(--rp-error);
}

.outcome-tied {
  background: #2b2f2c;
  color: var(--rp-muted);
}

.history-player {
  padding: 0.15rem 0.6rem;
  border: 1px solid var(--rp-border);
  border-radius: 999px;
  font-size: 0.85rem;
}

.history-player.is-me {
  font-weight: 700;
}

.history-player.is-winner {
  border-color: var(--rp-gold);
}

.history-player-score {
  color: var(--rp-muted);
}

.history-player.is-winner .history-player-score {
  color: var(--rp-gold);
}

.text-muted-rp {
  color: var(--rp-muted);
}

@media (max-width: 575.98px) {
  .profile-stats {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
