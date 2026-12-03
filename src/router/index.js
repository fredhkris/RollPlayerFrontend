import { createRouter, createWebHistory } from 'vue-router';
import CreateGameView from '../views/CreateGameView.vue';
import GameLobbyView from '../views/GameLobbyView.vue';
import GameRoomView from '../views/GameRoomView.vue';

const routes = [
  { path: '/', name: 'lobby', component: GameLobbyView },
  { path: '/games/new', name: 'create-game', component: CreateGameView },
  {
    path: '/games/:gameId',
    name: 'game-room',
    component: GameRoomView,
    props: (route) => ({ gameId: Number(route.params.gameId) }),
  },
];

export const router = createRouter({
  history: createWebHistory(),
  routes,
});
