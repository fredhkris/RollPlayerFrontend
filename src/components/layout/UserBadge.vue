<template>
  <div v-if="isLoggedIn" id="session-user" class="user-badge d-inline-flex align-items-center gap-2">
    <span class="user-avatar d-inline-flex align-items-center justify-content-center rounded-circle" aria-hidden="true">
      <PlayerIcon />
    </span>
    <span class="visually-hidden">Logget ind som</span>
    <span id="session-username" class="user-name" :title="`Logget ind som ${username}`">{{ username }}</span>
    <button id="logout-button" type="button" class="logout-button" @click="logOut">Log ud</button>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router';
import { logoutUser } from '../../api/auth.js';
import { useSession } from '../../auth/useSession.js';
import PlayerIcon from '../icons/PlayerIcon.vue';

const router = useRouter();
const { isLoggedIn, username, token, endSession } = useSession();

function logOut() {
  const loggedOutToken = token.value;

  // The session ends here at once, whatever the API answers
  endSession();
  router.push({ name: 'home' });

  // Ask the API to reject the token from now on; if it can't be reached, the browser has forgotten the token anyway
  logoutUser(loggedOutToken).catch(() => {});
}
</script>

<style scoped>
.user-badge {
  max-width: 20rem;
  padding: 0.3rem 0.3rem 0.3rem 0.3rem;
  border: 1px solid var(--rp-border);
  border-radius: 999px;
  background: rgba(29, 39, 31, 0.92);
  color: var(--rp-text);
  font-weight: 600;
}

.user-avatar {
  flex: 0 0 auto;
  width: 2rem;
  height: 2rem;
  background: linear-gradient(145deg, #4f8d63, #326347);
  color: #fff;
}

.user-name {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.logout-button {
  flex: 0 0 auto;
  margin-left: 0.25rem;
  padding: 0.3rem 0.8rem;
  border: 1px solid var(--rp-border);
  border-radius: 999px;
  background: transparent;
  color: var(--rp-muted);
  font-size: 0.85rem;
  font-weight: 600;
}

.logout-button:hover,
.logout-button:focus-visible {
  border-color: var(--rp-accent);
  color: var(--rp-text);
}
</style>
