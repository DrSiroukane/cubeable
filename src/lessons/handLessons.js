// The fourth extra level: the 3x3 with one hand (OH). The first four lessons only need
// Level 2, and the others are for those who know Level 3 and Level 4.
import { invertAlgorithm } from "../logic/moves3x3.js";
import { REPEATED } from "../solvers/algorithms.js";
import { ALL_PAIRS } from "../solvers/fullPairs.js";
import { solveOneHanded, solveOneHandedFully } from "../solvers/handSolver.js";
import {
  HAND_EDGES,
  HAND_EDGE_PARTS,
  HAND_LAST,
  HAND_LAST_PARTS,
  HAND_TOP,
  HAND_TOP_PACKS,
} from "../solvers/oneHand.js";
import { HOLDS, join } from "../solvers/solverTools.js";
import { getStage } from "../solvers/stages.js";

export const HAND_LEVEL = 36;

const demonstrate = (id, moves) => ({ id, focus: [], isDemo: true, moves });

const inStage = (stageId, steps) =>
  steps.map((step) => ({
    shown: getStage(stageId).shown,
    goal: stageId,
    ...step,
  }));

const teach = (parts) =>
  Object.entries(parts).map(([name, moves]) => ({ id: name, moves }));

const makePackLesson = (
  id,
  stageId,
  { before = [], parts, all, hasMixed }
) => ({
  id,
  solve: solveOneHandedFully,
  steps: [
    ...before,
    ...inStage(stageId, [
      ...teach(parts),
      {
        id: "practice",
        cases: Object.keys(parts).flatMap((name) => [
          all[name],
          `U ${all[name]} U`,
          `y ${all[name]} U'`,
        ]),
      },
      ...(hasMixed ? [{ id: "mixed", mixedStage: stageId }] : []),
    ]),
  ],
});

// Without those where the edge has to come out first.
const EASY_PAIRS = Object.keys(ALL_PAIRS).filter(
  (name) => !name.endsWith("Flipped")
);

export const HAND_LESSONS = [
  {
    id: "oneHand",
    steps: [
      { id: "goal", tour: "around" },
      { id: "hold" },
      demonstrate("right", ["R", "U'"]),
      demonstrate("push", ["U", "R'"]),
      demonstrate("double", ["U2"]),
      { id: "warmUp", focus: [], moves: Array(6).fill(REPEATED) },
    ],
  },
  {
    id: "handPairs",
    steps: inStage("handPairs", [
      {
        id: "goal",
        goal: undefined,
        setup: invertAlgorithm(ALL_PAIRS.rightFrontOther),
      },
      { id: "front", moves: ["U", "R U' R'"] },
      // They start with green in front, and so end with it on the right.
      { id: "back", end: "y'", moves: ["y'", "R' U R"] },
      { id: "flipped", end: "y'", moves: ["R U' R'", "y'", "R' U2 R"] },
      {
        id: "practice",
        cases: EASY_PAIRS.flatMap((name) =>
          HOLDS.map((hold) => join("U2", ALL_PAIRS[name], hold))
        ),
      },
      { id: "mixed", mixedStage: "handPairs", showPauses: true },
    ]),
  },
  {
    id: "handEdges",
    steps: inStage("handEdges", [
      { id: "goal", goal: undefined, tour: "aside" },
      ...teach(HAND_EDGE_PARTS),
      {
        id: "practice",
        cases: Object.values(HAND_EDGES).flatMap((algorithm) => [
          algorithm,
          `y ${algorithm}`,
        ]),
      },
      { id: "mixed", mixedStage: "handEdges" },
    ]),
  },
  {
    id: "handSolve",
    steps: [
      {
        id: "full",
        goal: "solved",
        mixedStage: "cross",
        showStages: true,
        showPauses: true,
      },
    ],
  },
  makePackLesson("handMiddle", "handTop", {
    before: [demonstrate("trick", ["r'", "R"])],
    parts: HAND_TOP_PACKS.handMiddle,
    all: HAND_TOP,
  }),
  makePackLesson("handLeft", "handTop", {
    parts: HAND_TOP_PACKS.handLeft,
    all: HAND_TOP,
    hasMixed: true,
  }),
  makePackLesson("handLast", "handLast", {
    parts: HAND_LAST_PARTS,
    all: HAND_LAST,
    hasMixed: true,
  }),
].map((lesson) => ({ solve: solveOneHanded, ...lesson, level: HAND_LEVEL }));
