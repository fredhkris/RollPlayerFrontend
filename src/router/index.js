import { createRouter, createWebHistory } from 'vue-router';
import CreateGameView from '../views/CreateGameView.vue';
import GameRoomView from '../views/GameRoomView.vue';
import HomeView from '../views/HomeView.vue';
import LoginView from '../views/LoginView.vue';
import ProfileView from '../views/ProfileView.vue';
import RegisterView from '../views/RegisterView.vue';
import { useSession } from '../auth/useSession.js';
import { DEFAULT_DICE_SIDES, isAllowedDiceSides } from '../game/rolls.js';

const routes = [
  { path: '/', name: 'home', component: HomeView },
  { path: '/games/new', name: 'create-game', component: CreateGameView, meta: { requiresLogin: true } },
  { path: '/register', name: 'register', component: RegisterView },
  { path: '/login', name: 'login', component: LoginView },
  { path: '/profile', name: 'profile', component: ProfileView, meta: { requiresLogin: true } },
  {
    path: '/games/:gameId',
    name: 'game-room',
    component: GameRoomView,
    props: (route) => ({
      gameId: Number(route.params.gameId),
      endCondition: route.query.endCondition === 'round-limit' ? 'round-limit' : 'target-score',
      targetScore: positiveInteger(route.query.targetScore, 50),
      roundLimit: positiveInteger(route.query.roundLimit, 10),
      diceCount: boundedInteger(route.query.diceCount, 1, 6, 1),
      sides: allowedSides(route.query.sides),
    }),
  },
];

function allowedSides(value) {
  const parsedValue = Number(value);
  return isAllowedDiceSides(parsedValue) ? parsedValue : DEFAULT_DICE_SIDES;
}

function positiveInteger(value, fallback) {
  const parsedValue = Number(value);
  return Number.isInteger(parsedValue) && parsedValue > 0 ? parsedValue : fallback;
}

function boundedInteger(value, minimum, maximum, fallback) {
  const parsedValue = Number(value);
  return Number.isInteger(parsedValue) && parsedValue >= minimum && parsedValue <= maximum
    ? parsedValue
    : fallback;
}

export const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach((to) => {
  if (to.meta.requiresLogin && !useSession().isLoggedIn.value) {
    return { name: 'login', query: { redirect: to.fullPath } };
  }
});
