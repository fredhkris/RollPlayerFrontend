export function gameRoomLocation(gameId, { endCondition, limit, diceCount, sides }) {
  const limitKey = endCondition === 'round-limit' ? 'roundLimit' : 'targetScore';

  return {
    name: 'game-room',
    params: { gameId },
    query: {
      endCondition,
      [limitKey]: String(limit),
      diceCount: String(diceCount),
      sides: String(sides),
    },
  };
}
