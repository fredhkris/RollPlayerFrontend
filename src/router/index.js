import { createRouter, createWebHistory } from 'vue-router';
import CreateGameView from '../views/CreateGameView.vue';
import GameLobbyView from '../views/GameLobbyView.vue';
import GameRoomView from '../views/GameRoomView.vue';
import RegisterView from '../views/RegisterView.vue';
import { DEFAULT_DICE_SIDES, isAllowedDiceSides } from '../game/rolls.js';

const routes = [
  { path: '/', name: 'lobby', component: GameLobbyView },
  { path: '/games/new', name: 'create-game', component: CreateGameView },
  { path: '/register', name: 'register', component: RegisterView },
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
