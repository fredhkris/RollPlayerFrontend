function isValidDieValue(value) {
  return value >= 1 && value <= 6;
}

export function rollsForGame(allRolls, gameId) {
  return allRolls
    .filter((roll) => roll.diceGameId === gameId && isValidDieValue(roll.value))
    .sort((a, b) => a.id - b.id);
}

export function numberThrowsPerPlayer(rolls) {
  const throwsSoFar = new Map();

  return rolls.map((roll) => {
    const throwNumber = (throwsSoFar.get(roll.playerNumber) ?? 0) + 1;
    throwsSoFar.set(roll.playerNumber, throwNumber);
    return { ...roll, throwNumber };
  });
}

export function nextPlayerNumber(lastRoll, playerCount) {
  if (!lastRoll) {
    return 1;
  }
  return (lastRoll.playerNumber % playerCount) + 1;
}

export function playerLabel(playerNumber) {
  return `Spiller ${playerNumber}`;
}
