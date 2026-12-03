import { request } from './client.js';

export function createGame(game) {
  return request('/api/DiceGame', { method: 'POST', body: game });
}

export function getDiceRolls() {
  return request('/api/diceroll');
}
