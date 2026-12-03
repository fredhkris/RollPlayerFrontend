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

const pipLayouts = {
  1: [5],
  2: [3, 7],
  3: [3, 5, 7],
  4: [1, 3, 7, 9],
  5: [1, 3, 5, 7, 9],
  6: [1, 3, 4, 6, 7, 9],
};

export function pipPositions(value) {
  return pipLayouts[value] ?? [];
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

export function gameEndResult(rolls, players, { endCondition, limit }) {
  const roundsPlayed = Math.floor(rolls.length / 2);

  if (roundsPlayed === 0) {
    return null;
  }

  const scores = scoresFromRolls(rolls, players);
  const hasReachedTarget =
    endCondition === 'target-score' &&
    scores.some((player) => player.score >= limit);
  const hasReachedRoundLimit =
    endCondition === 'round-limit' &&
    roundsPlayed >= limit;

  if (!hasReachedTarget && !hasReachedRoundLimit) {
    return null;
  }

  const highestScore = Math.max(...scores.map((player) => player.score));
  const winners = scores.filter((player) => player.score === highestScore);

  return {
    reason: hasReachedTarget ? 'target-score' : 'round-limit',
    roundsPlayed,
    scores,
    winnerPlayerNumber: winners.length === 1 ? winners[0].number : null,
  };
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
