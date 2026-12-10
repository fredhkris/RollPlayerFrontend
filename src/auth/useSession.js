import { computed, ref } from 'vue';

const STORAGE_KEY = 'rollplay.session';

// One shared session for the whole app, kept in localStorage so a reload keeps you logged in
const session = ref(loadSession());

export function useSession() {
  return {
    isLoggedIn: computed(() => session.value !== null),
    username: computed(() => session.value?.username ?? ''),
    token: computed(() => session.value?.token ?? ''),
    startSession,
    endSession,
  };
}

function startSession({ token, username }) {
  session.value = { token, username };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(session.value));
}

function endSession() {
  session.value = null;
  localStorage.removeItem(STORAGE_KEY);
}

function loadSession() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (stored?.token && stored?.username && !isExpired(stored.token)) {
      return stored;
    }
  } catch {
    // Unreadable data counts as logged out
  }
  localStorage.removeItem(STORAGE_KEY);
  return null;
}

// A JWT's middle part is base64url JSON with exp in seconds; the API still checks the signature
function isExpired(token) {
  try {
    const payload = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    const { exp } = JSON.parse(atob(payload));
    return typeof exp === 'number' && exp * 1000 <= Date.now();
  } catch {
    return true;
  }
}
