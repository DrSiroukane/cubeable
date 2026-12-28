// What the app knows about each puzzle. A cube is only a number, the stickers along one
// edge. The others are described here, and most of the app asks this file instead of
// asking which puzzle it is. puzzles.test.jsx checks that none of them lacks anything,
// and docs/development.md says how to add one.
import * as minxMoves from "./megaminx/minxMoves.js";
import * as pyramidMoves from "./pyramid/pyramidMoves.js";
import * as skewbMoves from "./skewb/skewbMoves.js";
import * as square1Moves from "./square1/square1Moves.js";

export const CUBE_SIZES = [2, 3, 4, 5];

// - moves: the puzzle itself, with makeCube, parseAlgorithm, invertAlgorithm...
// - getSolved: its pieces when it is solved.
// - words: how the texts about it are called in each group of en.js.
// - shortId: how the names of its stages begin. Other timers call it like that too, but not a
//   Megaminx.
// - levels: those of its lessons, also in en.js. The first one is for beginners.
// - methods: the ways to solve it, with the first one for beginners.
// - keys: the turns that have a key, or none if it draws its own keys.
// - turnsCorners: nothing but the label shows then where the front is.
// - isMixedAsHeld: a scramble starts with the puzzle held as in the lessons. For a cube,
//   white is on top then, and yellow in the lessons.
// - turnToMix: the moves from there to how it is held for a scramble. A cube has z2.
const OTHERS = {
  [pyramidMoves.PYRAMID]: {
    moves: pyramidMoves,
    getSolved: pyramidMoves.getSolvedPyramid,
    words: "pyramid",
    shortId: "pyra",
    levels: [26, 27],
    methods: ["beginner", "fast", "computer"],
    keys: "ULRBulrby",
    turnsCorners: true,
    isMixedAsHeld: true,
  },
  [skewbMoves.SKEWB]: {
    moves: skewbMoves,
    getSolved: skewbMoves.getSolvedSkewb,
    words: "skewb",
    shortId: "skewb",
    levels: [28, 30],
    methods: ["beginner", "fast", "computer"],
    keys: "ULRBxyz",
    turnsCorners: true,
    isMixedAsHeld: false,
  },
  [square1Moves.SQUARE1]: {
    moves: square1Moves,
    getSolved: square1Moves.getSolvedSquare1,
    words: "square1",
    shortId: "sq1",
    levels: [29, 31],
    methods: ["beginner", "fast", "computer"],
    keys: null,
    turnsCorners: false,
    isMixedAsHeld: true,
  },
  [minxMoves.MEGAMINX]: {
    moves: minxMoves,
    getSolved: minxMoves.getSolvedMinx,
    words: "megaminx",
    shortId: "minx",
    levels: [32, 33],
    methods: ["beginner", "fast"],
    keys: minxMoves.MINX_KEYS,
    turnsCorners: false,
    isMixedAsHeld: false,
    turnToMix: minxMoves.TURN_TO_MIX,
  },
};

// In the order in which the app shows them.
export const OTHER_PUZZLES = Object.keys(OTHERS);

export const ALL_PUZZLES = [...CUBE_SIZES, ...OTHER_PUZZLES];

// Gives undefined for a cube.
export const getOther = (puzzle) => OTHERS[puzzle];

export const isOther = (puzzle) => puzzle in OTHERS;

// One of the values for each of the other puzzles: { pyraminx: ..., skewb: ..., ... }.
export const forEachOther = (getOne) =>
  Object.fromEntries(
    OTHER_PUZZLES.map((puzzle) => [puzzle, getOne(OTHERS[puzzle], puzzle)])
  );

// What a group of texts says about this puzzle, or undefined for a cube.
export const getWordsOf = (group, puzzle) => group[OTHERS[puzzle]?.words];
