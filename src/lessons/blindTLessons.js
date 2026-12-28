// The T method: one algorithm, the T perm, for the edges, for the corners and after an odd
// number of letters. The edges are those of Old Pochmann, so only the corners are new.
import { invertAlgorithm } from "../logic/moves3x3.js";
import { SWAP_RIGHT_CORNERS } from "../solvers/algorithms.js";
import {
  getLetterGroups,
  getLetterMoves,
  solveBlindT,
  solveBlindWholeT,
} from "../solvers/blindSolver.js";
import { ALL_STICKERS, CENTRES_AND_CORNERS } from "../solvers/stages.js";
import { USED_LETTERS } from "./blindCases.js";

const LEVEL = 34;
const KIND = "tCorners";

// The back and the bottom are enough for these, with two turns at most.
export const EASY_T_CORNERS = [..."BEOXGKSUVW"];

const watch = (id, letter) => ({
  id,
  letters: `CB${letter}`,
  moves: getLetterGroups(letter, KIND),
});

const practise = (id, letters) => ({
  id,
  goal: "blindCorners",
  letters: "all",
  hasSwap: true,
  cases: letters.map((letter) => getLetterMoves(letter, KIND)),
});

const CORNER_LESSONS = [
  {
    id: "blindTMeet",
    steps: [
      { id: "idea", tour: "around", setup: "R U' F2 L D' B R2 U F' L2" },
      {
        id: "swap",
        shown: ALL_STICKERS,
        letters: "CB",
        setup: invertAlgorithm(SWAP_RIGHT_CORNERS),
      },
      {
        id: "memory",
        shown: ALL_STICKERS,
        goal: "blindCorners",
        isMemory: true,
        cases: [SWAP_RIGHT_CORNERS],
      },
      { id: "guided", task: "write", count: 3, isGuided: true },
      { id: "write", task: "write" },
    ],
  },
  {
    id: "blindTCorners",
    steps: [
      watch("one", "O"),
      watch("two", "K"),
      {
        id: "rule",
        shown: ALL_STICKERS,
        letters: "CB",
        focus: [],
        isDemo: true,
        end: "B D",
        moves: ["B", "D"],
      },
      practise("easy", EASY_T_CORNERS),
      watch("three", "A"),
      watch("right", "H"),
      watch("front", "D"),
      practise("practice", USED_LETTERS[KIND]),
    ],
  },
  {
    id: "blindTSolve",
    steps: [
      { id: "short", task: "blind", count: 4 },
      { id: "full", task: "blind" },
      {
        id: "turns",
        goal: "blindCorners",
        mixedStage: "blindCorners",
        count: 4,
        hasCover: true,
        hasSwap: true,
      },
    ],
  },
].map((lesson) => ({
  ...lesson,
  letterKind: KIND,
  solve: solveBlindT,
  steps: lesson.steps.map((step) => ({ shown: CENTRES_AND_CORNERS, ...step })),
}));

export const BLIND_T_LESSONS = [
  ...CORNER_LESSONS,
  {
    id: "blindTWhole",
    letterKind: "bothT",
    solve: solveBlindWholeT,
    steps: [
      {
        id: "watch",
        moves: [
          getLetterMoves("L", "edges"),
          SWAP_RIGHT_CORNERS,
          getLetterMoves("O", KIND),
        ],
      },
      {
        id: "practice",
        goal: "blindOdd",
        mixedStage: "blindOdd",
        count: { edges: 1, corners: 1 },
        hasSwap: true,
      },
      { id: "full", task: "blind" },
      {
        id: "turns",
        goal: "blindOdd",
        mixedStage: "blindOdd",
        count: [
          { edges: 2, corners: 2 },
          { edges: 3, corners: 1 },
        ],
        hasCover: true,
        hasSwap: true,
      },
      { id: "real", tour: "around", setup: "R U' F2 L D' B R2 U F' L2" },
      { id: "next" },
    ],
  },
].map((lesson) => ({ ...lesson, level: LEVEL }));
