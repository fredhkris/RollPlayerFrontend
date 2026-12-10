import { request } from './client.js';

export function createGame({ diceCount, sides }) {
  const game = {
    players: [],
    numberOfDice: Array.from({ length: diceCount }, () => ({ sides })),
    currentplayerId: 0,
    createdAt: new Date().toISOString(),
  };

  return request('/api/DiceGame', { method: 'POST', body: game });
}

export async function getDiceRolls() {
  return (await request('/api/diceroll')) ?? [];
}
