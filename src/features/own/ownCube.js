// The colours of the user's own cube, which the browser remembers. So a mistake can be
// corrected later, and the solution is still there after a phone call.
import { createSavedState } from "../../storage/savedState.js";
import { solveHugeYau } from "../../solvers/hugeYauSolver.js";
import { solveYau } from "../../solvers/yauSolver.js";
import { toColours } from "../../logic/bigFaces.js";
import { getBigMoves } from "../../logic/bigMoves.js";
import { exportFacelets } from "../../logic/notation.js";
import { formatMove, invertAlgorithm, makeCube } from "../../logic/moves3x3.js";
import { solveFacelets } from "../../logic/solver.js";
import {
  MINX_COLOURS,
  findMinxSetup,
  makeEmptyMinx,
  readMinxStickers,
} from "../../puzzles/megaminx/minxFacelets.js";
import { MEGAMINX } from "../../puzzles/megaminx/minxMoves.js";
import {
  PYRAMID_COLOURS,
  findPyramidSetup,
  hasSwappedColours,
  makeEmptyPyramid,
  readPyramidStickers,
} from "../../puzzles/pyramid/pyramidFacelets.js";
import { OTHER_PUZZLES, getOther } from "../../puzzles/puzzles.js";
import { PYRAMID } from "../../puzzles/pyramid/pyramidMoves.js";
import {
  SKEWB_COLOURS,
  findSkewbSetup,
  makeEmptySkewb,
  readSkewbStickers,
} from "../../puzzles/skewb/skewbFacelets.js";
import { SKEWB } from "../../puzzles/skewb/skewbMoves.js";
import {
  SQUARE1_ENTRIES,
  findSquare1Setup,
  makeEmptySquare1,
  readSquare1Entries,
} from "../../puzzles/square1/square1Entry.js";
import { SQUARE1 } from "../../puzzles/square1/square1Moves.js";
import {
  COLOURS,
  FACES,
  ROTATIONS,
  completeFacelets,
  findRotation,
  hasFixedCentres,
  makeEmpty,
  readStickers,
  readStickersHeldNormally,
} from "./facelets.js";

export const OWN_SIZES = [3, 2, 4, 5, ...OTHER_PUZZLES];

// What is not the same for a puzzle that is no cube.
const OTHERS = {
  [PYRAMID]: {
    colours: PYRAMID_COLOURS,
    makeEmpty: makeEmptyPyramid,
    findSetup: findPyramidSetup,
    readStickers: (pyramid) =>
      readPyramidStickers(pyramid, isOwnPyramidSwapped()),
  },
  [SKEWB]: {
    colours: SKEWB_COLOURS,
    makeEmpty: makeEmptySkewb,
    findSetup: findSkewbSetup,
    readStickers: readSkewbStickers,
  },
  // Its pieces have no fixed places, so these are not stickers but the pieces one by one.
  [SQUARE1]: {
    colours: SQUARE1_ENTRIES,
    makeEmpty: makeEmptySquare1,
    findSetup: findSquare1Setup,
    readStickers: readSquare1Entries,
  },
  [MEGAMINX]: {
    colours: MINX_COLOURS,
    makeEmpty: makeEmptyMinx,
    findSetup: findMinxSetup,
    readStickers: readMinxStickers,
  },
};

const forEachSize = (getOne) =>
  Object.fromEntries(OWN_SIZES.map((size) => [size, getOne(size)]));

const makeEmptyOf = (cubeSize) =>
  OTHERS[cubeSize]?.makeEmpty() ?? makeEmpty(cubeSize);

const getColoursOf = (cubeSize) => OTHERS[cubeSize]?.colours ?? COLOURS;

const EMPTY = {
  cubeSize: OWN_SIZES[0],
  stickers: forEachSize(makeEmptyOf),
  setups: forEachSize(() => ""),
};

const parseStickers = (saved, cubeSize) =>
  makeEmptyOf(cubeSize).map((centre, index) =>
    getColoursOf(cubeSize).includes(saved?.[cubeSize]?.[index])
      ? (centre ?? saved[cubeSize][index])
      : centre
  );

const parseSetup = (saved, cubeSize) => {
  const setup = saved?.[cubeSize];
  try {
    if (OTHERS[cubeSize]) getOther(cubeSize).moves.makeCube(setup);
    else if (cubeSize > 3) getBigMoves(cubeSize).parseAlgorithm(setup);
    else makeCube(setup);
    return setup;
  } catch {
    return "";
  }
};

const { get, save, subscribe, clean } = createSavedState(
  "rubiks-cube-own",
  EMPTY,
  ({ cubeSize, stickers, setups }) => ({
    cubeSize: OWN_SIZES.includes(cubeSize) ? cubeSize : EMPTY.cubeSize,
    stickers: forEachSize((size) => parseStickers(stickers, size)),
    setups: forEachSize((size) => parseSetup(setups, size)),
  })
);

export const getOwnCube = get;
export const subscribeToOwnCube = subscribe;

export const chooseOwnSize = (cubeSize) => save({ ...get(), cubeSize });

const saveOf = (key, value) => {
  const { cubeSize, [key]: values } = get();
  save({ ...get(), [key]: { ...values, [cubeSize]: value } });
};

export const setSticker = (index, colour) => {
  const { cubeSize, stickers } = get();
  saveOf(
    "stickers",
    stickers[cubeSize].map((old, one) => (one === index ? colour : old))
  );
};

// names: { [index]: colour }, as the camera sees them. The centres stay as they are.
export const setStickers = (names) => {
  const { cubeSize, stickers } = get();
  saveOf(
    "stickers",
    stickers[cubeSize].map((old, index) => names[index] ?? old)
  );
};

export const clearStickers = () =>
  saveOf("stickers", makeEmptyOf(get().cubeSize));

// Whether red and blue are the other way round on the user's pyramid.
export const isOwnPyramidSwapped = () =>
  hasSwappedColours(get().stickers[PYRAMID]);

const readCentres = (rotation) => {
  const facelets = exportFacelets(makeCube(rotation));
  return Object.fromEntries(
    FACES.map((face, index) => [face, facelets[index * 9 + 4]])
  );
};

// The solution can end with the cube held in another way.
const findBigSetup = (stickers, cubeSize) => {
  const big = getBigMoves(cubeSize);
  const colours = toColours(stickers, cubeSize);
  const solve = cubeSize === 4 ? solveYau : solveHugeYau;
  const solution = solve(null, undefined, colours)
    .map(({ moves }) => moves)
    .join(" ");
  const end = big.turnColours(colours, solution);
  const solved = big.readColours(big.makeCube(""));
  const rotation = ROTATIONS.find(
    (one) => big.turnColours(solved, one) === end
  );
  return `${rotation} ${big.invertAlgorithm(solution)}`.trim();
};

// The moves that mix a solved cube like this one: the way back from its solution.
export const findSetup = async (stickers, cubeSize) => {
  if (OTHERS[cubeSize]) return OTHERS[cubeSize].findSetup(stickers);
  if (cubeSize > 3) return findBigSetup(stickers, cubeSize);
  const facelets = completeFacelets(stickers, cubeSize);
  const isSolved = facelets === FACES.map((face) => face.repeat(9)).join("");
  const solution = isSolved ? [] : await solveFacelets(facelets);
  const mix = invertAlgorithm(solution.map(formatMove).join(" "));
  return `${findRotation(stickers, cubeSize, readCentres)} ${mix}`.trim();
};

// From a file, for a cube that has no colours here yet.
export const addSavedOwnCube = (value) => {
  const saved = clean(value);
  const current = get();
  const isEmpty = (size) =>
    current.stickers[size].join() === makeEmptyOf(size).join();
  const pick = (key) =>
    forEachSize((size) => (isEmpty(size) ? saved : current)[key][size]);
  save({ ...current, stickers: pick("stickers"), setups: pick("setups") });
};

export const saveSetup = (setup) => saveOf("setups", setup);

// How far the user is with the real cube, to go on from there after a pause.
export const saveCube = (cube, setup) => {
  saveSetup(setup);
  const { cubeSize } = getOwnCube();
  if (OTHERS[cubeSize]) {
    saveOf("stickers", OTHERS[cubeSize].readStickers(cube));
    return;
  }
  saveOf(
    "stickers",
    hasFixedCentres(cubeSize)
      ? readStickersHeldNormally(cube, cubeSize)
      : readStickers(cube, cubeSize)
  );
};
