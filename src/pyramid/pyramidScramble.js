// Scrambles for a real pyramid like at a competition: any position is as likely as any
// other, and it takes 11 turns to get there, and then the tips. Hold it with yellow below
// and green in front.
import { invertAlgorithm } from "./pyramidMoves.js";
import { SOLVED, findSolution, getTurns } from "./pyramidSearch.js";

const NUM_TURNS = 11;
// At a competition, a position that is nearer to the solved one is not used.
const MIN_TURNS = 6;

const shuffle = (list, random) => {
  const shuffled = [...list];
  for (let index = shuffled.length - 1; index > 0; index--) {
    const other = Math.floor(random() * (index + 1));
    [shuffled[index], shuffled[other]] = [shuffled[other], shuffled[index]];
  }
  return shuffled;
};

const isEven = (order) =>
  order
    .flatMap((one, index) => order.slice(index + 1).map((other) => one > other))
    .filter(Boolean).length %
    2 ===
  0;

const makeRandomPosition = (random) => {
  const order = shuffle(SOLVED.edges, random);
  // Every turn moves three edges round, so two alone can never change places. And there
  // is always an even number of flipped ones.
  if (!isEven(order)) [order[0], order[1]] = [order[1], order[0]];
  const flips = order.slice(1).map(() => Math.floor(random() * 2));
  const numFlipped = flips.reduce((sum, flip) => sum + flip, 0);
  return {
    edges: order.map((edge, index) => edge + (flips[index] ?? numFlipped % 2)),
    centres: SOLVED.centres.map(() => Math.floor(random() * 3)),
  };
};

const isTooEasy = (position) =>
  Array.from({ length: MIN_TURNS }).some((_, numTurns) =>
    findSolution(position, numTurns)
  );

const makeTips = (random) =>
  [..."ulrb"].flatMap(
    (tip) => [[], [tip], [`${tip}'`]][Math.floor(random() * 3)]
  );

export const makePyramidScramble = (random = Math.random) => {
  const turns = getTurns();
  for (;;) {
    const position = makeRandomPosition(random);
    if (isTooEasy(position)) continue;
    const solution = findSolution(position, NUM_TURNS, shuffle(turns, random));
    // A few positions cannot be reached in exactly so many turns.
    if (!solution) continue;
    return [invertAlgorithm(solution.join(" ")), ...makeTips(random)].join(" ");
  }
};
