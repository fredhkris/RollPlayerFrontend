import { inject, provide } from 'vue';
import { MAX_PLAYERS, playerLabel } from './rolls.js';

const PLAYER_NAME_KEY = Symbol('playerName');

export function providePlayerNames(players) {
  provide(PLAYER_NAME_KEY, (playerNumber) =>
    players.value.find((player) => player.number === playerNumber)?.name ?? playerLabel(playerNumber),
  );
}

export function usePlayerName() {
  return inject(PLAYER_NAME_KEY, playerLabel);
}

export function playerColor(playerNumber) {
  return ((playerNumber - 1) % MAX_PLAYERS) + 1;
}
