// The stages of the beginner method for a Square-1, as on the sheet of the 3x3.
import {
  SOLVED_STATE,
  SQUARE1,
  getNameOfCode,
  invertAlgorithm,
  isCorner,
  makeCube,
  readState,
} from "../../puzzles/square1/square1Moves.js";
import {
  CHANGE_ONE_EDGE,
  CHANGE_TWO_EDGES,
  FIX_MIDDLE,
  SHAPE_CASES,
  SQUARE1_STAGES,
  SWAP_EDGES,
  SWAP_LOWER_CORNERS,
  SWAP_ONE_PAIR,
  SWAP_UPPER_CORNERS,
} from "../../puzzles/square1/square1Stages.js";
import { makeStages } from "./sheetStages.js";

const join = (...parts) => parts.filter(Boolean).join(" ");

const getShapeMoves = (count) => SHAPE_CASES[count].moves.join(" ");

// A cube whose colours are scrambled, where only the shape matters.
const MIXED_CUBE = "(1,0) / (3,-3) / (-1,0)";
const STAR = join(MIXED_CUBE, invertAlgorithm(getShapeMoves(2)));
// The star of the lesson, with the moves that lead to it.
const NEXT_STAR = join(invertAlgorithm(getShapeMoves(4)), "(0,-5)");
const LONGER = "/ (0,-4) /";
const THREE_BELOW = "/ (6,0)";

// The pieces that light up. Those in the other layer, or those at another place in it.
const findPieces = (setup, isOfKind, isWrong) => {
  const state = readState(makeCube(setup));
  return ["top", "bottom"].flatMap((layer) => {
    const solved = SOLVED_STATE[layer];
    return [...new Set(state[layer])]
      .filter((code) => isOfKind(code) && isWrong(code, state[layer], solved))
      .map(getNameOfCode);
  });
};
const isElsewhere = (code, layer, solved) => !solved.includes(code);
const isMoved = (code, layer, solved) =>
  layer.indexOf(code) !== solved.indexOf(code);
const isEdge = (code) => !isCorner(code);

// The Square-1 before these moves.
const makeCase = (moves, isOfKind, isWrong) => {
  const setup = invertAlgorithm(moves);
  return { setup, moves, lit: findPieces(setup, isOfKind, isWrong) };
};

const makeShapeCase = (count) => ({
  setup: join(MIXED_CUBE, invertAlgorithm(getShapeMoves(count))),
  moves: getShapeMoves(count),
  layers: "D",
});

const beforeStar = (moves) => join(NEXT_STAR, invertAlgorithm(moves));

const THREE_ON_TOP = ["ULB", "ULF", "DRB"];
const OTHER_THREE = ["URF", "URB", "DLF"];

// layers: which of the two are in the picture.
const STAGES = {
  sq1Star: {
    goal: { setup: STAR, layers: "U" },
    cases: {
      below: {
        setup: beforeStar(join(THREE_BELOW, "(0,-4) /")),
        moves: THREE_BELOW,
        lit: THREE_ON_TOP,
      },
      longer: { setup: beforeStar(LONGER), moves: "/", lit: OTHER_THREE },
      last: { setup: beforeStar("/"), moves: "/", lit: OTHER_THREE },
    },
    layout: "wide",
  },
  sq1Shape: {
    goal: { setup: MIXED_CUBE, layers: "U" },
    cases: {
      none: makeShapeCase(0),
      one: makeShapeCase(1),
      two: makeShapeCase(2),
      three: makeShapeCase(3),
      four: makeShapeCase(4),
    },
    layout: "wide",
  },
  sq1Corners: {
    goal: { setup: "", layers: "D", isBelow: true },
    cases: {
      two: makeCase("(1,0) / (-1,0)", isCorner, isElsewhere),
      one: makeCase("(1,0) / (3,0) / (-1,0)", isCorner, isElsewhere),
      four: makeCase("(1,0) / (6,6) / (-1,0)", isCorner, isElsewhere),
    },
    layout: "half",
  },
  sq1Edges: {
    goal: { setup: "", layers: "D", isBelow: true },
    cases: {
      two: makeCase(CHANGE_TWO_EDGES, isEdge, isElsewhere),
      one: makeCase(CHANGE_ONE_EDGE, isEdge, isElsewhere),
    },
    layout: "half",
  },
  sq1Places: {
    goal: { setup: "", layers: "U" },
    cases: {
      top: makeCase(SWAP_UPPER_CORNERS, isCorner, isMoved),
      bottom: makeCase(SWAP_LOWER_CORNERS, isCorner, isMoved),
    },
    layout: "half",
  },
  sq1Sides: {
    goal: { setup: "", layers: "U" },
    cases: {
      both: makeCase(SWAP_EDGES, isEdge, isMoved),
      last: makeCase(SWAP_ONE_PAIR, isEdge, isMoved),
    },
    layout: "wide",
  },
  sq1Middle: {
    goal: { setup: "", hasMiddle: true, layers: "U" },
    cases: {
      turned: {
        setup: invertAlgorithm(FIX_MIDDLE),
        moves: FIX_MIDDLE,
        hasMiddle: true,
      },
    },
    layout: "half",
  },
};

const addShown = (id, { goal, cases, ...stage }) => {
  const { shown } = SQUARE1_STAGES.find((one) => one.id === id);
  return {
    ...stage,
    goal: { ...goal, shown },
    cases: Object.fromEntries(
      Object.entries(cases).map(([caseId, one]) => [caseId, { ...one, shown }])
    ),
  };
};

export const SQUARE1_SHEET_STAGES = makeStages(
  Object.fromEntries(
    Object.entries(STAGES).map(([id, stage]) => [id, addShown(id, stage)])
  ),
  SQUARE1
);
