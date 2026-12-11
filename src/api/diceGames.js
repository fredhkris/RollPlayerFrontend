import { request } from './client.js';

export function createGame({ diceCount, sides, playerIds }, token) {
  const game = {
    numberOfDice: Array.from({ length: diceCount }, () => ({ sides })),
    playerIds,
    createdAt: new Date().toISOString(),
  };

  return request('/api/DiceGame', { method: 'POST', body: game, token });
}

export function getGame(gameId) {
  return request(`/api/DiceGame/${gameId}`);
}

export async function getDiceRolls() {
  return (await request('/api/diceroll')) ?? [];
}
