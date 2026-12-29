// The cases of the algorithm trainer: the last layer of Levels 2 to 4 and of the
// extra levels, the faster method of the 2x2, and what only big cubes have.
import {
  ADD_CORNER_PIECE,
  FLIP_EDGE,
  FLIP_OUTER_PARTS,
  INSERT_CORNER_PIECE,
  INSERT_SIDE_PIECE,
  LAST_EDGES,
  LAST_PIECES,
  MINI_ENDS,
  MINI_TOP,
  PAIR_EDGES,
  SINGLE_LAST_EDGES,
  SWAP_DIAGONAL_CORNERS,
  SWAP_EDGES,
  SWAP_RIGHT_CORNERS,
  TURN_EDGE_OVER,
  WIDE_YELLOW_CROSS,
  YELLOW_CROSS,
  YELLOW_FACE,
} from "../../solvers/algorithms.js";
import { solveBig } from "../../solvers/bigSolver.js";
import { getAllPairs, getPairMoves } from "../../solvers/blindPairs.js";
import {
  BLIND_WAYS,
  getLetterMoves,
  solveBlind,
  solveBlindEdgePairs,
  solveBlindEdges,
  solveBlindPairs,
  solveBlindT,
} from "../../solvers/blindSolver.js";
import {
  solveFast,
  solveFullPairs,
  solveFully,
  solveSmoothly,
  solveTopCorners,
  solveWinterTop,
} from "../../solvers/fastSolver.js";
import { solveHuge } from "../../solvers/hugeSolver.js";
import { solveHugeYau } from "../../solvers/hugeYauSolver.js";
import {
  CORNER_PACK_NAMES,
  FULL_PAIR_NAMES,
  PACKS,
  TOP_PACK_NAMES,
  WINTER_PACK_NAMES,
  getMovesOfSize,
} from "../../lessons/lessons.js";
import { solveMiniFast } from "../../solvers/miniSolver.js";
import { ALL_PAIRS, BASIC_PAIRS } from "../../solvers/fullPairs.js";
import {
  solveOneHanded,
  solveOneHandedFully,
} from "../../solvers/handSolver.js";
import {
  HAND_EDGES,
  HAND_LAST,
  HAND_TOP,
  HAND_TOP_PACKS,
} from "../../solvers/oneHand.js";
import { TOP_CORNERS } from "../../solvers/topCorners.js";
import { WHOLE_TOP } from "../../solvers/wholeTop.js";
import { WINTER_TOP } from "../../solvers/winterTop.js";
import { solveYau } from "../../solvers/yauSolver.js";
import { ALL_PUZZLES, OTHER_PUZZLES, getOther } from "../../puzzles/puzzles.js";
import {
  EASY_FACES,
  LAST_FACES,
  MORE_FACES,
} from "../../puzzles/megaminx/minxLessons.js";
import {
  GREY_FACE,
  LAST_MINX_CORNERS,
  LAST_MINX_EDGES,
} from "../../puzzles/megaminx/minxStages.js";
import { solveMegaminxFast } from "../../puzzles/megaminx/minxSolver.js";
import { solvePyramidFast } from "../../puzzles/pyramid/pyramidSolver.js";
import { LAST_THREE } from "../../puzzles/pyramid/pyramidStages.js";
import { solveSquare1Fast } from "../../puzzles/square1/square1Solver.js";
import {
  BOTH_CORNERS,
  BOTH_EDGES,
  SAME_COLOURS,
} from "../../puzzles/square1/square1Stages.js";
import { SKEWB } from "../../puzzles/skewb/skewbMoves.js";
import { solveSkewbFast } from "../../puzzles/skewb/skewbSolver.js";
import {
  LAST_CENTRES,
  LAST_CORNERS,
  LAST_ENDS,
} from "../../puzzles/skewb/skewbStages.js";
import {
  HOLDS,
  TOP_TURNS,
  TOP_TURNS_AND_HOLDS,
  join,
} from "../../solvers/solverTools.js";
import { BASIC_CASES, makeBasicCube } from "./basicCases.js";

// Each set has the id of the stage that it finishes.
const SETS = {
  fastYellowCross: {
    line: YELLOW_CROSS,
    angle: WIDE_YELLOW_CROSS,
    dot: join(YELLOW_CROSS, WIDE_YELLOW_CROSS),
  },
  yellowFace: YELLOW_FACE,
  lastCorners: { same: SWAP_RIGHT_CORNERS, diagonal: SWAP_DIAGONAL_CORNERS },
  lastEdges: LAST_EDGES,
  lastPieces: LAST_PIECES,
  wholeTop: WHOLE_TOP,
  topCorners: TOP_CORNERS,
  winterTop: WINTER_TOP,
  pairs: ALL_PAIRS,
  handEdges: HAND_EDGES,
  handTop: HAND_TOP,
  handLast: HAND_LAST,
  miniTop: MINI_TOP,
  miniEnds: MINI_ENDS,
  bigEdges: {
    pair: PAIR_EDGES,
    over: join(TURN_EDGE_OVER, PAIR_EDGES),
  },
  yauRest: {
    flip: FLIP_EDGE,
    swap: SWAP_EDGES,
    both: join(FLIP_EDGE, SWAP_EDGES),
  },
  hugeSides: { corner: INSERT_CORNER_PIECE, side: INSERT_SIDE_PIECE },
  hugeLast: {
    exchange: PAIR_EDGES,
    over: join(TURN_EDGE_OVER, PAIR_EDGES),
    flip: FLIP_OUTER_PARTS,
  },
  hugeYauSides: ADD_CORNER_PIECE,
  hugeYauRest: SINGLE_LAST_EDGES,
  pyraEdges: LAST_THREE,
  skewbTwist: LAST_CORNERS,
  skewbFive: LAST_CENTRES,
  sq1Colours: SAME_COLOURS,
  sq1BothCorners: BOTH_CORNERS,
  sq1BothEdges: BOTH_EDGES,
  minxFace: GREY_FACE,
  minxLastCorners: LAST_MINX_CORNERS,
  minxLastEdges: LAST_MINX_EDGES,
};

export const TRAINER_SIZES = ALL_PUZZLES;

// How the names of the stages start, if they are not for a 3x3.
const SIZES = {
  mini: 2,
  big: 4,
  yau: 4,
  huge: 5,
  ...Object.fromEntries(
    OTHER_PUZZLES.map((puzzle) => [getOther(puzzle).shortId, puzzle])
  ),
};

const getSize = (stageId) =>
  SIZES[Object.keys(SIZES).find((start) => stageId.startsWith(start))] ?? 3;

export const TRAINER_SETS = Object.entries(SETS).map(([stageId, cases]) => ({
  stageId,
  cubeSize: getSize(stageId),
  cases: Object.entries(cases).map(([name, algorithm]) => ({
    id: `${stageId}/${name}`,
    stageId,
    cubeSize: getSize(stageId),
    name,
    algorithm,
  })),
}));

export const TRAINER_CASES = TRAINER_SETS.flatMap(({ cases }) => cases);

// Two letters at once, for solving blindfolded. There are too many for a list, so they
// are chosen by their first letter.
export const PAIR_KINDS = ["corners", "m2"];

export const PAIR_CASES = PAIR_KINDS.flatMap((letterKind) =>
  getAllPairs(letterKind).map((letters) => ({
    id: `${letterKind}/${letters}`,
    stageId: "blindOdd",
    cubeSize: 3,
    letterKind,
    letters,
    algorithm: getPairMoves(letters, letterKind),
  }))
);

// One letter of a 3x3 at a time, to learn the setup moves. A button makes the swap.
export const SETUP_KINDS = ["edges", "tCorners", "corners"];

const countMoves = (moves) => moves.split(" ").length;

// The letters with the shortest setups come first. The one that is already at the swap spot
// needs none.
const getSetupLetters = (letterKind) => {
  const { turns } = BLIND_WAYS[letterKind];
  return Object.keys(turns)
    .filter((letter) => turns[letter])
    .sort((one, other) => countMoves(turns[one]) - countMoves(turns[other]));
};

export const SETUP_CASES = SETUP_KINDS.flatMap((letterKind) =>
  getSetupLetters(letterKind).map((letter) => ({
    id: `setup/${letterKind}/${letter}`,
    stageId: BLIND_WAYS[letterKind].stage,
    cubeSize: 3,
    isSetup: true,
    letterKind,
    letters: letter,
    algorithm: getLetterMoves(letter, letterKind),
  }))
);

export const ALL_CASES = [
  ...BASIC_CASES,
  ...TRAINER_CASES,
  ...PAIR_CASES,
  ...SETUP_CASES,
];

// The sets that are split into the packs of the lessons.
const SET_PACKS = {
  lastPieces: PACKS,
  wholeTop: TOP_PACK_NAMES,
  topCorners: CORNER_PACK_NAMES,
  winterTop: WINTER_PACK_NAMES,
  pairs: { pairs: Object.keys(BASIC_PAIRS), ...FULL_PAIR_NAMES },
  handTop: Object.fromEntries(
    Object.entries(HAND_TOP_PACKS).map(([id, pack]) => [id, Object.keys(pack)])
  ),
  minxFace: {
    minxFace: EASY_FACES,
    minxFaceMore: MORE_FACES,
    minxFaceLast: LAST_FACES,
  },
  yauRest: { bigFlip: ["flip"], bigSwap: ["swap", "both"] },
  skewbFive: {
    skewbRow: ["overTop", "aroundRight", "aroundLeft"],
    skewbFive: ["swapFront", "swapRight"],
  },
};

const findSteps = ([stageId, packs]) =>
  Object.fromEntries(
    Object.entries(packs).flatMap(([lessonId, names]) =>
      names.map((name) => [`${stageId}/${name}`, `${lessonId}/${name}`])
    )
  );

// The step that teaches a case, if it is not in the lesson of its stage.
const LESSON_STEPS = {
  "fastYellowCross/line": "yellowCross/line",
  ...Object.assign({}, ...Object.entries(SET_PACKS).map(findSteps)),
  "yauRest/flip": "bigFlip/moves",
  "yauRest/swap": "bigSwap/moves",
  "yauRest/both": "bigSwap/moves",
  "hugeSides/corner": "hugeSides/lastTwo",
  "hugeSides/side": "hugeSides/lastTwo",
  "hugeLast/over": "hugeLast/exchange",
  "hugeYauSides/back": "hugeYauSides/corner",
  "hugeYauSides/front": "hugeYauSides/corner",
  "hugeYauRest/frontToRight": "hugeYauRest/lastEdges",
  "hugeYauRest/frontToLeft": "hugeYauRest/others",
  "hugeYauRest/opposite": "hugeYauRest/others",
  "hugeYauRest/neighbours": "hugeYauRest/others",
  "pyraEdges/roundRight": "pyraRound/roundRight",
  "pyraEdges/roundLeft": "pyraRound/roundLeft",
  "pyraEdges/mixedRight": "pyraMixed/mixedRight",
  "pyraEdges/mixedLeft": "pyraMixed/mixedLeft",
};

export const getLessonStep = (id) => LESSON_STEPS[id] ?? id;

// The sets for the list to choose from. The big ones are split into the packs
// of the lessons.
export const TRAINER_GROUPS = TRAINER_SETS.flatMap(
  ({ stageId, cubeSize, cases }) => {
    const packIds = Object.keys(SET_PACKS[stageId] ?? {});
    if (packIds.length === 0) return { lessonId: stageId, cubeSize, cases };
    return packIds.map((lessonId) => ({
      lessonId,
      cubeSize,
      cases: cases.filter(({ id }) =>
        getLessonStep(id).startsWith(`${lessonId}/`)
      ),
    }));
  }
);

// Until the learner chooses, train what the lessons have shown, or the first pack.
export const getDefaultCases = (doneSteps, cubeSize) => {
  const isOfCube = (one) => one.cubeSize === cubeSize;
  const getIds = ({ cases }) => cases.map(({ id }) => id);
  const seen = TRAINER_SETS.filter(isOfCube)
    .flatMap(getIds)
    .filter((id) => doneSteps.includes(getLessonStep(id)));
  return seen.length > 0 ? seen : getIds(TRAINER_GROUPS.find(isOfCube));
};

export const isOfSize = (cubeSize) => {
  const ids = TRAINER_CASES.filter((other) => other.cubeSize === cubeSize).map(
    ({ id }) => id
  );
  return (id) => ids.includes(id);
};

const pickRandom = (list, random) => list[Math.floor(random() * list.length)];

// How often a case comes up at each level, from unknown to well known.
const WEIGHTS = [8, 5, 3, 2, 1];
export const MAX_LEVEL = WEIGHTS.length - 1;

// Hard cases come up more often, but never twice in a row.
export const pickCase = (ids, results, previousId, random = Math.random) => {
  const others = ids.filter((id) => id !== previousId);
  const candidates = others.length > 0 ? others : ids;
  const getWeight = (id) => WEIGHTS[results[id]?.level ?? 0];
  const total = candidates.reduce((sum, id) => sum + getWeight(id), 0);
  let rest = random() * total;
  const pickedId =
    candidates.find((id) => {
      rest -= getWeight(id);
      return rest < 0;
    }) ?? candidates.at(-1);
  return ALL_CASES.find(({ id }) => id === pickedId);
};

// More new ones at a time would only get mixed up.
const MAX_NEW_PAIRS = 5;
const LEARNED_LEVEL = 2;

export const isPairLearned = (result) => result?.level >= LEARNED_LEVEL;

// Those that were trained before, and a few new ones as soon as others are learned.
const limitNew = (cases, results) => {
  const ids = cases.map(({ id }) => id);
  const started = ids.filter((id) => results[id]);
  const learning = started.filter((id) => !isPairLearned(results[id]));
  const numNew = Math.max(0, MAX_NEW_PAIRS - learning.length);
  return [...started, ...ids.filter((id) => !results[id]).slice(0, numNew)];
};

// The pairs of these first letters that come up now.
export const findPairsToTrain = (letterKind, firstLetters, results) =>
  limitNew(
    PAIR_CASES.filter(
      (pair) =>
        pair.letterKind === letterKind && firstLetters.includes(pair.letters[0])
    ),
    results
  );

// Without any letters, all of them count.
export const getSetupCases = (letterKind, chosenLetters = "") =>
  SETUP_CASES.filter(
    (setupCase) =>
      setupCase.letterKind === letterKind &&
      (chosenLetters === "" || chosenLetters.includes(setupCase.letters))
  );

export const findSetupsToTrain = (letterKind, chosenLetters, results) =>
  limitNew(getSetupCases(letterKind, chosenLetters), results);

const SOLVERS = {
  lastPieces: solveSmoothly,
  wholeTop: solveFully,
  topCorners: solveTopCorners,
  winterTop: solveWinterTop,
  pairs: solveFullPairs,
  handEdges: solveOneHanded,
  handTop: solveOneHandedFully,
  handLast: solveOneHandedFully,
  miniTop: solveMiniFast,
  miniEnds: solveMiniFast,
  bigEdges: solveBig,
  yauRest: solveYau,
  hugeSides: solveHuge,
  hugeLast: solveHuge,
  hugeYauSides: solveHugeYau,
  hugeYauRest: solveHugeYau,
  pyraEdges: solvePyramidFast,
  skewbTwist: solveSkewbFast,
  skewbFive: solveSkewbFast,
  sq1Colours: solveSquare1Fast,
  sq1BothCorners: solveSquare1Fast,
  sq1BothEdges: solveSquare1Fast,
  minxFace: solveMegaminxFast,
  minxLastCorners: solveMegaminxFast,
  minxLastEdges: solveMegaminxFast,
};

const PAIR_SOLVERS = { corners: solveBlindPairs, m2: solveBlindEdgePairs };
const SETUP_SOLVERS = {
  edges: solveBlindEdges,
  tCorners: solveBlindT,
  corners: solveBlind,
};

// Both layers of a Square-1 turn alone, and it is always held in the same way.
const BOTH_LAYERS = [0, 3, 6, -3].flatMap((upper) =>
  [0, 3, 6, -3].map((lower) => (upper || lower ? `(${upper},${lower})` : ""))
);

const MINX_HOLDS_ON_TABLE = ["", "y", "y2", "y2'", "y'"];
const MINX_TOP_TURNS = ["", "U", "U2", "U2'", "U'"];

// Everywhere else, the case is the same however the top is turned.
const TURNS = {
  // The corners must stay above their centres for the last edges.
  lastEdges: HOLDS,
  handEdges: HOLDS,
  bigEdges: HOLDS,
  hugeLast: HOLDS,
  hugeYauRest: HOLDS,
  // From the other two sides, the moves would be mirrored.
  hugeSides: ["", "x'"],
  hugeYauSides: ["", "x", "x'", "x2"],
  // A corner of a pyramid only has three positions.
  pyraEdges: ["", "U", "U'"].flatMap((turn) =>
    ["", "y", "y'"].map((hold) => join(turn, hold))
  ),
  // Its top does not turn alone.
  skewbTwist: HOLDS,
  skewbFive: HOLDS,
  sq1Colours: BOTH_LAYERS,
  sq1BothCorners: BOTH_LAYERS,
  sq1BothEdges: BOTH_LAYERS,
  minxFace: MINX_TOP_TURNS,
  minxLastCorners: MINX_TOP_TURNS.flatMap((turn) =>
    MINX_HOLDS_ON_TABLE.map((hold) => join(turn, hold))
  ),
  minxLastEdges: MINX_HOLDS_ON_TABLE,
  // The letters are only right when the cube is held like this.
  blindOdd: [""],
  blindEdges: [""],
  blindCorners: [""],
};

// The other four centres are built with white on the left.
const WHITE_LEFT = { hugeSides: "z", hugeYauSides: "z" };

// The moves before a case. They leave the puzzle held in the usual way.
export const getCaseSetup = ({ algorithm, name, cubeSize }) =>
  join(
    cubeSize === SKEWB ? LAST_ENDS[name] : "",
    getMovesOfSize(cubeSize).invertAlgorithm(algorithm)
  );

// The algorithm backwards, seen from any side.
export const getSetups = (trainerCase) => {
  const { stageId } = trainerCase;
  const mix = getCaseSetup(trainerCase);
  // Both layers count, so each of them can be the one with the pair, and the
  // top does not have to fit the bottom.
  if (stageId === "miniEnds") {
    return ["", "x2"].flatMap((flip) =>
      TOP_TURNS_AND_HOLDS.map((turns) => join(flip, mix, flip, turns))
    );
  }
  // The colours of the pair change with the side in front.
  if (stageId === "pairs") {
    return HOLDS.flatMap((hold) =>
      TOP_TURNS.map((turn) => join(hold, mix, turn))
    );
  }
  const turns = TURNS[stageId] ?? TOP_TURNS;
  return turns.map((turn) => join(WHITE_LEFT[stageId], mix, turn));
};

// Mixes the cube so that this case is left, seen from any side.
export const makeTrainerCube = (trainerCase, random = Math.random) => {
  const { stageId, cubeSize, letterKind, isSetup, step } = trainerCase;
  if (step) return makeBasicCube(trainerCase);
  const letterSolvers = isSetup ? SETUP_SOLVERS : PAIR_SOLVERS;
  const setup = pickRandom(getSetups(trainerCase), random);
  const solve = letterSolvers[letterKind] ?? SOLVERS[stageId] ?? solveFast;
  const parts = solve(getMovesOfSize(cubeSize).makeCube(setup), stageId);
  return {
    setup,
    parts,
    solution: join(...parts.map(({ moves }) => moves)),
  };
};
