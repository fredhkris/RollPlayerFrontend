import { inject, provide } from 'vue';
import { playerLabel } from './rolls.js';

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
  return ((playerNumber - 1) % 2) + 1;
}
