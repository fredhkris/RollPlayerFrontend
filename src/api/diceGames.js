import { DEFAULT_DICE_SIDES } from '../game/rolls.js';
import { request } from './client.js';

const DEFAULT_TARGET_SCORE = 50;

export function createGame({ endCondition, limit, diceCount, sides }) {
  const game = {
    players: [],
    numberOfDice: Array.from({ length: diceCount }, () => ({ sides })),
    currentplayerId: 0,
    createdAt: new Date().toISOString(),
    endCondition,
    endConditionValue: limit,
  };

  return request('/api/DiceGame', { method: 'POST', body: game });
}

export async function getGameSettings(gameId) {
  const game = await request(`/api/DiceGame/${gameId}`);

  return {
    endCondition: game.endCondition ?? 'target-score',
    limit: game.endConditionValue ?? DEFAULT_TARGET_SCORE,
    diceCount: Math.max(game.numberOfDice.length, 1),
    sides: game.numberOfDice[0]?.sides ?? DEFAULT_DICE_SIDES,
  };
}

export async function getDiceRolls() {
  return (await request('/api/diceroll')) ?? [];
}
