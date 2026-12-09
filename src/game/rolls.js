export const DICE_SIDE_OPTIONS = [4, 6, 8, 10, 12, 20];
export const DEFAULT_DICE_SIDES = 6;

export function isAllowedDiceSides(sides) {
  return DICE_SIDE_OPTIONS.includes(sides);
}

export function diceTypeLabel(sides) {
  return `D${sides}`;
}

function isValidDieValue(value, sides) {
  return Number.isInteger(value) && value >= 1 && value <= sides;
}

export function rollsForGame(allRolls, gameId, sides = DEFAULT_DICE_SIDES) {
  return allRolls
    .filter((roll) => roll.diceGameId === gameId && isValidDieValue(roll.value, sides))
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

function completedRoundResults(rolls, players, diceCount) {
  const rollsPerRound = players.length * diceCount;
  const roundCount = Math.floor(rolls.length / rollsPerRound);
  const roundResults = [];

  for (let index = 0; index < roundCount; index += 1) {
    const roundRolls = rolls.slice(index * rollsPerRound, (index + 1) * rollsPerRound);
    const diceByPlayer = new Map(players.map((player) => [player.number, []]));

    for (const roll of roundRolls) {
      diceByPlayer.get(roll.playerNumber)?.push(roll.value);
    }

    if (players.some((player) => diceByPlayer.get(player.number).length !== diceCount)) {
      break;
    }

    const totals = players.map((player) => ({
      playerNumber: player.number,
      value: diceByPlayer.get(player.number).reduce((sum, value) => sum + value, 0),
    }));

    roundResults.push(getRoundResult(totals[0], totals[1], index + 1));
  }

  return roundResults;
}

function scoresFromRoundResults(roundResults, players) {
  const scoreByPlayer = new Map(players.map((player) => [player.number, 0]));

  for (const round of roundResults) {
    if (round.winnerPlayerNumber === null) {
      continue;
    }

    scoreByPlayer.set(
      round.winnerPlayerNumber,
      scoreByPlayer.get(round.winnerPlayerNumber) + round.points,
    );
  }

  return players.map((player) => ({
    ...player,
    score: scoreByPlayer.get(player.number),
  }));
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

export function usesPips(sides) {
  return sides <= 6;
}

export function latestRoundResult(rolls, diceCount = 1, players = [
  { number: 1 },
  { number: 2 },
]) {
  const rollsPerRound = players.length * diceCount;
  if (rolls.length === 0 || rolls.length % rollsPerRound !== 0) {
    return null;
  }

  const roundResults = completedRoundResults(rolls, players, diceCount);
  return roundResults.at(-1) ?? null;
}

export function latestRollsByPlayer(rolls, players, diceCount = 1) {
  const rollsPerRound = diceCount * players.length;
  const currentRoundStart = Math.floor(Math.max(rolls.length - 1, 0) / rollsPerRound) * rollsPerRound;
  const rollsByPlayer = new Map();

  for (const roll of rolls.slice(currentRoundStart)) {
    const playerRolls = rollsByPlayer.get(roll.playerNumber) ?? [];
    playerRolls.push(roll);
    rollsByPlayer.set(roll.playerNumber, playerRolls);
  }

  return players.map((player) => ({
    playerNumber: player.number,
    dice: (rollsByPlayer.get(player.number) ?? []).slice(-diceCount),
  }));
}

export function scoresFromRolls(rolls, players, diceCount = 1) {
  const roundResults = completedRoundResults(rolls, players, diceCount);
  return scoresFromRoundResults(roundResults, players);
}

export function gameEndResult(rolls, players, { endCondition, limit, diceCount = 1 }) {
  const roundResults = completedRoundResults(rolls, players, diceCount);
  const roundsPlayed = roundResults.length;

  if (roundsPlayed === 0) {
    return null;
  }

  const scores = scoresFromRoundResults(roundResults, players);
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

export function nextPlayerNumber(lastRoll, playerCount, diceCount = 1) {
  if (!lastRoll) {
    return 1;
  }

  if (lastRoll.throwNumber % diceCount !== 0) {
    return lastRoll.playerNumber;
  }

  return (lastRoll.playerNumber % playerCount) + 1;
}

export function playerLabel(playerNumber) {
  return `Spiller ${playerNumber}`;
}
