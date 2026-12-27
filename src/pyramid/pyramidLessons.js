// The lessons for a pyramid: the first way, and a faster one. The words are in enPyramid.js, under the same
// ids. What a step can have is explained in lessons.js.
import { getOther } from "../puzzles/puzzles.js";
import { PYRAMID, invertAlgorithm } from "./pyramidMoves.js";
import { PUT_FROM_LEFT, PUT_FROM_RIGHT } from "./pyramidInserts.js";
import {
  ALL_PYRAMID_STICKERS,
  CYCLE,
  FLIP,
  LAST_THREE,
  PYRAMID_CENTRES,
  PYRAMID_EDGES,
  PYRAMID_STAGES,
  PYRAMID_TIPS,
} from "./pyramidStages.js";

export const [PYRAMID_LEVEL, PYRAMID_FAST_LEVEL] = getOther(PYRAMID).levels;

const TWICE = `${CYCLE} ${CYCLE}`;

const makeStageLesson = (id, steps, setup) => {
  const { shown, isBelow, sidesMatter } = PYRAMID_STAGES.find(
    (stage) => stage.id === id
  );
  return {
    id,
    steps: [
      {
        id: "goal",
        shown,
        view: isBelow ? "below" : undefined,
        tour: sidesMatter ? "aside" : undefined,
        setup,
      },
      ...steps.map((step) => ({ shown, goal: id, ...step })),
      { id: "mixed", shown, goal: id, mixedStage: id },
    ],
  };
};

const LESSONS = [
  {
    id: "pyraMeet",
    steps: [
      { id: "shape", tour: "around" },
      { id: "tips", shown: PYRAMID_TIPS, tour: "around" },
      { id: "centres", shown: PYRAMID_CENTRES, tour: "around" },
      { id: "edges", shown: PYRAMID_EDGES, tour: "around" },
      { id: "hold", tour: "aside" },
      { id: "quiz", questions: ["pyraTip", "pyraCentre", "pyraEdge"] },
    ],
  },
  {
    id: "pyraMoves",
    steps: [
      {
        id: "letters",
        focus: [],
        isDemo: true,
        views: ["right", "right", "right", "farRight"],
        moves: ["U U'", "L L'", "R R'", "B B'"],
      },
      { id: "three", focus: [], isDemo: true, moves: ["R", "R", "R"] },
      {
        id: "small",
        focus: [],
        isDemo: true,
        moves: ["u u'", "l l'", "r r'", "R R'"],
      },
      { id: "quiz", questions: ["pyraFrontCorner", "pyraFarCorner"] },
      { id: "whole", focus: [], isDemo: true, moves: ["y", "y'"] },
      {
        id: "practice",
        goal: "pyraFlip",
        cases: ["R", "L'", "U", "r'", "R'", "U'", "l", "L", "u'", "B"],
      },
    ],
  },
  makeStageLesson("pyraTips", [
    { id: "tips", moves: ["u'", "l", "r"] },
    { id: "centres", moves: ["L'", "R", "B"] },
    {
      id: "practice",
      cases: ["l R'", "u' L b", "r B' L'", "u l' R", "b' r L R'"],
    },
  ]),
  makeStageLesson("pyraBottom", [
    { id: "find", setup: invertAlgorithm(PUT_FROM_LEFT) },
    { id: "fromLeft", moves: PUT_FROM_LEFT.split(" ") },
    { id: "fromRight", moves: PUT_FROM_RIGHT.split(" ") },
    { id: "turnFirst", moves: ["U'", PUT_FROM_RIGHT] },
    { id: "stuck", moves: [PUT_FROM_LEFT, "U", PUT_FROM_RIGHT] },
    {
      id: "practice",
      cases: [
        PUT_FROM_LEFT,
        PUT_FROM_RIGHT,
        `U ${PUT_FROM_LEFT}`,
        `U' ${PUT_FROM_RIGHT}`,
        `U' ${PUT_FROM_LEFT}`,
        `U ${PUT_FROM_RIGHT}`,
        `y ${PUT_FROM_LEFT}`,
        `y' U ${PUT_FROM_RIGHT}`,
      ],
    },
  ]),
  makeStageLesson(
    "pyraPlaces",
    [
      { id: "match", moves: ["U"] },
      { id: "once", moves: ["R U R'", "U", "R U R'"] },
      { id: "twice", moves: [CYCLE, CYCLE] },
      {
        id: "practice",
        cases: [CYCLE, `U ${CYCLE}`, `U' ${CYCLE}`, TWICE, `U' ${TWICE}`],
      },
    ],
    invertAlgorithm(CYCLE)
  ),
  makeStageLesson(
    "pyraFlip",
    [
      { id: "moves", moves: ["R' L R L'", "U L' U' L"] },
      { id: "holding", moves: ["y", "R' L R L'", "U L' U' L"] },
      { id: "practice", cases: [FLIP, `y ${FLIP}`, `y' ${FLIP}`] },
    ],
    invertAlgorithm(FLIP)
  ),
  {
    id: "pyraSolve",
    steps: [
      {
        id: "full",
        goal: "pyraFlip",
        mixedStage: "pyraTips",
        showStages: true,
      },
    ],
  },
];

const { roundRight, roundLeft, mixedRight, mixedLeft } = LAST_THREE;

// The last three edges in one go. The steps with an algorithm have the names of the cases,
// so that the trainer finds them.
const makeCaseLesson = (id, steps) => ({
  id,
  steps: steps.map((step) => ({ goal: "pyraEdges", ...step })),
});

const FAST_LESSONS = [
  makeCaseLesson("pyraRound", [
    { id: "idea", tour: "aside", setup: invertAlgorithm(mixedRight) },
    { id: "look", tour: "aside", setup: invertAlgorithm(roundRight) },
    { id: "roundRight", moves: ["R U R'", "U", "R U R'"] },
    { id: "roundLeft", moves: ["R U' R'", "U'", "R U' R'"] },
    { id: "turnFirst", moves: ["U'", roundLeft] },
    {
      id: "practice",
      cases: [roundRight, roundLeft].flatMap((algorithm) => [
        algorithm,
        `U ${algorithm}`,
        `U' ${algorithm}`,
      ]),
    },
  ]),
  makeCaseLesson("pyraMixed", [
    { id: "own", tour: "aside", setup: invertAlgorithm(mixedRight) },
    { id: "mixedRight", moves: ["R'", "L' U' L U", "R"] },
    { id: "mixedLeft", moves: ["L", "R U R' U'", "L'"] },
    { id: "holding", moves: ["y", mixedRight] },
    {
      id: "practice",
      cases: [mixedRight, mixedLeft].flatMap((algorithm) => [
        algorithm,
        `y ${algorithm}`,
        `y' ${algorithm}`,
        `U y ${algorithm}`,
      ]),
    },
  ]),
  makeCaseLesson("pyraEdges", [
    { id: "flip", moves: ["R' L R L'", "U L' U' L"] },
    { id: "decide", tour: "aside", setup: invertAlgorithm(`y ${mixedLeft}`) },
    {
      id: "practice",
      cases: Object.values(LAST_THREE).flatMap((algorithm, index) => [
        algorithm,
        `${["U y", "U' y'"][index % 2]} ${algorithm}`,
      ]),
    },
    { id: "mixed", mixedStage: "pyraEdges" },
  ]),
  {
    id: "pyraSolveFaster",
    steps: [
      {
        id: "start",
        shown: [...PYRAMID_TIPS, ...PYRAMID_CENTRES],
        moves: ["R r", "L' l'", "B"],
      },
      {
        id: "full",
        goal: "pyraEdges",
        mixedStage: "pyraTips",
        showStages: true,
        showPauses: true,
      },
    ],
  },
];

const addLevel = (level) => (lesson) => ({
  ...lesson,
  level,
  steps: lesson.steps.map((step) => ({ shown: ALL_PYRAMID_STICKERS, ...step })),
});

export const PYRAMID_LESSONS = [
  ...LESSONS.map(addLevel(PYRAMID_LEVEL)),
  ...FAST_LESSONS.map(addLevel(PYRAMID_FAST_LEVEL)),
];
