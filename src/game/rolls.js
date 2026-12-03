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

function getRoundResult(firstRoll, secondRoll, number) {
  const isTie = firstRoll.value === secondRoll.value;
  const hasDifferentPlayers = firstRoll.playerNumber !== secondRoll.playerNumber;
  const winnerPlayerNumber =
    isTie || !hasDifferentPlayers
      ? null
      : firstRoll.value > secondRoll.value
        ? firstRoll.playerNumber
        : secondRoll.playerNumber;

  return {
    number,
    isTie,
    winnerPlayerNumber,
    points: winnerPlayerNumber === null ? 0 : firstRoll.value + secondRoll.value,
  };
}

export function latestRoundResult(rolls) {
  const completedRoundCount = Math.floor(rolls.length / 2);

  if (completedRoundCount === 0) {
    return null;
  }

  const firstRollIndex = (completedRoundCount - 1) * 2;
  return getRoundResult(
    rolls[firstRollIndex],
    rolls[firstRollIndex + 1],
    completedRoundCount,
  );
}

export function scoresFromRolls(rolls, players) {
  const scoreByPlayer = new Map(players.map((player) => [player.number, 0]));

  for (let index = 0; index + 1 < rolls.length; index += 2) {
    const round = getRoundResult(rolls[index], rolls[index + 1], index / 2 + 1);

    if (round.winnerPlayerNumber === null) {
      continue;
    }

    const currentScore = scoreByPlayer.get(round.winnerPlayerNumber);

    if (currentScore !== undefined) {
      scoreByPlayer.set(
        round.winnerPlayerNumber,
        currentScore + round.points,
      );
    }
  }

  return players.map((player) => ({
    ...player,
    score: scoreByPlayer.get(player.number),
  }));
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
