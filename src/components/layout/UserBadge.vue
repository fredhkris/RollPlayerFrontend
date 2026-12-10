<template>
  <div v-if="isLoggedIn" id="session-user" class="user-badge d-inline-flex align-items-center gap-2" :title="`Logget ind som ${username}`">
    <span class="user-avatar d-inline-flex align-items-center justify-content-center rounded-circle" aria-hidden="true">
      <PlayerIcon />
    </span>
    <span class="visually-hidden">Logget ind som</span>
    <span id="session-username" class="user-name">{{ username }}</span>
  </div>
</template>

<script setup>
import { useSession } from '../../auth/useSession.js';
import PlayerIcon from '../icons/PlayerIcon.vue';

const { isLoggedIn, username } = useSession();
</script>

<style scoped>
.user-badge {
  max-width: 16rem;
  padding: 0.3rem 0.85rem 0.3rem 0.3rem;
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
</style>
