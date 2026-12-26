// Scrambles for a real Skewb like at a competition: any position is as likely as any
// other, and it takes 11 turns to get there. Hold it with white on top and green in front.
import { invertAlgorithm } from "./skewbMoves.js";
import {
  SKEWB_TURNS,
  countPositions,
  getNext,
  listTurns,
} from "./skewbSearch.js";
import {
  TURNS_FROM_SOLVED,
  getFromSolved,
  goBackToSolved,
} from "./skewbShortest.js";

const NUM_TURNS = 11;
const NUM_FIRST_TURNS = NUM_TURNS - TURNS_FROM_SOLVED;
// Nearly every position has a way of 11 turns, and about one try of fifty finds it.
const MAX_TRIES = 5000;

const pick = (count, random) => Math.floor(random() * count);

const isSameCorner = (one, other) =>
  SKEWB_TURNS[one][0] === SKEWB_TURNS[other][0];

const makeFirstTurns = (random) => {
  const turns = [];
  while (turns.length < NUM_FIRST_TURNS) {
    const turn = pick(SKEWB_TURNS.length, random);
    if (turns.length === 0 || !isSameCorner(turns.at(-1), turn)) {
      turns.push(turn);
    }
  }
  return turns;
};

// Random turns until the solved Skewb is as far away as the rest of the turns reach.
const findLongSolution = (position, random) => {
  const known = getFromSolved();
  for (let count = 0; count < MAX_TRIES; count++) {
    const first = makeFirstTurns(random);
    const middle = first.reduce(getNext, position);
    if (
      known.has(middle) &&
      listTurns(known, middle).length === TURNS_FROM_SOLVED
    ) {
      const rest = goBackToSolved(middle);
      if (!isSameCorner(first.at(-1), rest[0])) return [...first, ...rest];
    }
  }
  return null;
};

export const makeSkewbScramble = (random = Math.random) => {
  for (;;) {
    const position = pick(countPositions(), random);
    // At a competition, a position that needs fewer than 7 turns is not used.
    if (getFromSolved().has(position)) continue;
    const solution = findLongSolution(position, random);
    if (!solution) continue;
    return invertAlgorithm(solution.map((turn) => SKEWB_TURNS[turn]).join(" "));
  }
};
