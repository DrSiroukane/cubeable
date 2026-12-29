import { readBigStickers } from "../../logic/bigFaces";
import { getBigMoves } from "../../logic/bigMoves";
import {
  exportSolverFacelets,
  invertAlgorithm,
  makeCube,
} from "../../logic/moves3x3";
import {
  formatSingmaster,
  generateFaceTurnScramble,
} from "../../logic/notation";
import { makeRandomScramble } from "../../logic/solver";
import { solveMiniShortest } from "../../solvers/miniShortest";
import { ALL_PUZZLES, getOther } from "../../puzzles/puzzles";
import { readHeldMinxStickers } from "../../puzzles/megaminx/minxFacelets";
import {
  MEGAMINX,
  TURN_TO_MIX,
  makeCube as makeMinx,
  formatMove as formatMinxMove,
  makeScramble,
} from "../../puzzles/megaminx/minxMoves";
import { PYRAMID } from "../../puzzles/pyramid/pyramidMoves";
import { makePyramidScramble } from "../../puzzles/pyramid/pyramidScramble";
import { readSkewbStickers } from "../../puzzles/skewb/skewbFacelets";
import { SKEWB, makeCube as makeSkewb } from "../../puzzles/skewb/skewbMoves";
import { makeSkewbScramble } from "../../puzzles/skewb/skewbScramble";
import { SQUARE1 } from "../../puzzles/square1/square1Moves";
import { makeSquare1Scramble } from "../../puzzles/square1/square1Scramble";

const NUM_TURNS = 25;

const pickRandom = (list) => list[Math.floor(Math.random() * list.length)];

const AXES = { U: "y", D: "y", L: "x", R: "x", F: "z", B: "z" };
const getAxis = (layer) => AXES[layer[0]];

// Two turns of the same layer in a row would be only one, also when there are
// only turns of the same axis between them.
const makeRandomTurns = (layers, count) => {
  const turns = [];
  while (turns.length < count) {
    const layer = pickRandom(layers);
    const isWasted = turns
      .slice(
        turns.findLastIndex((turn) => getAxis(turn) !== getAxis(layer)) + 1
      )
      .some((turn) => turn.replace(/['2]$/, "") === layer);
    if (!isWasted) turns.push(layer + pickRandom(["", "2", "'"]));
  }
  return turns.join(" ");
};

// Turns that never move the corner below at the back on the left, so that white
// stays on top and green in front. So many of them reach every position.
const MINI_TURNS = 100;
const MIN_MINI_TURNS = 4;

const makeMiniScramble = () => {
  for (;;) {
    const mix = makeRandomTurns([..."URF"], MINI_TURNS);
    const scramble = invertAlgorithm(solveMiniShortest(makeCube(mix)));
    if (scramble.split(" ").length >= MIN_MINI_TURNS) return scramble;
  }
};

const BIG_LAYERS = [..."UDLRFB", "Uw", "Rw", "Fw"];
const HUGE_LAYERS = [..."UDLRFB", "Uw", "Dw", "Lw", "Rw", "Fw", "Bw"];

// Many random turns are nearly as good, for when the solver cannot be loaded.
const makeNormalScramble = async () => {
  try {
    return await makeRandomScramble();
  } catch (error) {
    console.error("Failed to make a random scramble:", error);
    return formatSingmaster(generateFaceTurnScramble(NUM_TURNS));
  }
};

const MAKERS = {
  2: makeMiniScramble,
  3: makeNormalScramble,
  4: () => makeRandomTurns(BIG_LAYERS, 40),
  5: () => makeRandomTurns(HUGE_LAYERS, 60),
  [PYRAMID]: () => makePyramidScramble(),
  [SKEWB]: () => makeSkewbScramble(),
  [SQUARE1]: async () => {
    // It can take a moment, so the screen gets the time to say so first.
    await new Promise((resolve) => setTimeout(resolve, 20));
    return makeSquare1Scramble();
  },
  [MEGAMINX]: () => makeScramble().map(formatMinxMove).join(" "),
};

// The puzzles that somebody can choose.
export const TIMER_SIZES = ALL_PUZZLES;

export const makeTimerScramble = async (cubeSize) => MAKERS[cubeSize]();

// Old solves may have no turns, and a file can have anything.
export const canMix = (cubeSize, scramble) => {
  if (!scramble) return false;
  try {
    const other = getOther(cubeSize);
    if (other) other.moves.makeCube(scramble);
    else readFaces(cubeSize, scramble);
    return true;
  } catch {
    return false;
  }
};

// The Skewbs of the app begin with yellow on top, and a scramble with white on top.
export const makeTimedSkewb = (scramble) => makeSkewb(`z2 ${scramble}`);

// The colours of its stickers, in the order of skewbFacelets.js.
export const readTimedSkewb = (scramble) =>
  readSkewbStickers(makeTimedSkewb(scramble));

// The Megaminxes of the app begin with white below, and a scramble with white on top and
// dark green in front.
export const makeTimedMinx = (scramble) =>
  makeMinx(`${TURN_TO_MIX} ${scramble}`);

// The colours of its stickers as it is held then, in the order of minxFacelets.js.
export const readTimedMinx = (scramble) =>
  readHeldMinxStickers(makeTimedMinx(scramble));

const FACES = "URFDLB";

const readBigFaces = (cubeSize, scramble) => {
  const cube = getBigMoves(cubeSize).makeCube(scramble);
  const stickers = readBigStickers(cube, cubeSize);
  const size = cubeSize * cubeSize;
  return [...FACES].map((_, face) =>
    stickers.slice(face * size, (face + 1) * size)
  );
};

// The colours of the mixed cube, face after face in the order of FACES, and row
// after row. Each colour has the letter of the face where it is when solved.
export const readFaces = (cubeSize, scramble) => {
  if (cubeSize > 3) return readBigFaces(cubeSize, scramble);
  const facelets = exportSolverFacelets(makeCube(scramble));
  return [...FACES].map((_, face) =>
    [...facelets.slice(face * 9, (face + 1) * 9)].filter(
      // A 2x2 is the corners of a 3x3.
      (_, index) => cubeSize === 3 || [0, 2, 6, 8].includes(index)
    )
  );
};
