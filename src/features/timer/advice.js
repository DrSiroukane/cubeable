// What would save the most time now, as the timer and the lessons know it.
import { HAND_LEVEL } from "../../lessons/handLessons.js";
import { LESSONS, getNextStep, isLessonDone } from "../../lessons/lessons.js";
import {
  MINX_FAST_LEVEL,
  MINX_LEVEL,
} from "../../puzzles/megaminx/minxLessons.js";
import { MEGAMINX } from "../../puzzles/megaminx/minxMoves.js";
import { PYRAMID } from "../../puzzles/pyramid/pyramidMoves.js";
import {
  PYRAMID_FAST_LEVEL,
  PYRAMID_LEVEL,
} from "../../puzzles/pyramid/pyramidLessons.js";
import {
  SKEWB_FAST_LEVEL,
  SKEWB_LEVEL,
} from "../../puzzles/skewb/skewbLessons.js";
import { SKEWB } from "../../puzzles/skewb/skewbMoves.js";
import {
  SQUARE1_FAST_LEVEL,
  SQUARE1_LEVEL,
} from "../../puzzles/square1/square1Lessons.js";
import { SQUARE1 } from "../../puzzles/square1/square1Moves.js";
import { ONE_HANDED } from "./timerCategories.js";
import { getAverage } from "./timerStats.js";

export const SOLVES_NEEDED = 5;

// From the slowest. Someone this fast knows the levels before these, no matter
// where they learned them.
const ADVICE = {
  2: [
    { id: "knowTheMoves", from: 30_000, levels: [5, 6] },
    { id: "bothLayers", from: 0, levels: [6, 5] },
  ],
  3: [
    { id: "knowTheMoves", from: 120_000, levels: [1, 2] },
    { id: "fewerMoves", from: 45_000, levels: [2, 3, 4] },
    { id: "moreAlgorithms", from: 0, levels: [3, 4, 2, 35, 10, 12] },
  ],
  [ONE_HANDED]: [{ id: "oneHand", from: 0, levels: [HAND_LEVEL, 3, 4] }],
  4: [
    { id: "bigStages", from: 180_000, levels: [7, 9] },
    { id: "whiteEdgesFirst", from: 0, levels: [9, 7] },
  ],
  5: [
    { id: "bigStages", from: 360_000, levels: [8, 11] },
    { id: "whiteEdgesFirst", from: 0, levels: [11, 8] },
  ],
  [PYRAMID]: [
    {
      id: "knowTheMoves",
      from: 30_000,
      levels: [PYRAMID_LEVEL, PYRAMID_FAST_LEVEL],
    },
    {
      id: "lastThree",
      from: 10_000,
      levels: [PYRAMID_FAST_LEVEL, PYRAMID_LEVEL],
    },
    { id: "lookAhead", from: 0, levels: [PYRAMID_FAST_LEVEL] },
  ],
  [SKEWB]: [
    {
      id: "knowTheMoves",
      from: 30_000,
      levels: [SKEWB_LEVEL, SKEWB_FAST_LEVEL],
    },
    {
      id: "lastFive",
      from: 12_000,
      levels: [SKEWB_FAST_LEVEL, SKEWB_LEVEL],
    },
    { id: "planWhiteSide", from: 0, levels: [SKEWB_FAST_LEVEL] },
  ],
  [SQUARE1]: [
    {
      id: "knowTheMoves",
      from: 90_000,
      levels: [SQUARE1_LEVEL, SQUARE1_FAST_LEVEL],
    },
    {
      id: "bothAtOnce",
      from: 35_000,
      levels: [SQUARE1_FAST_LEVEL, SQUARE1_LEVEL],
    },
    { id: "planShape", from: 0, levels: [SQUARE1_FAST_LEVEL] },
  ],
  [MEGAMINX]: [
    {
      id: "knowTheMoves",
      from: 420_000,
      levels: [MINX_LEVEL, MINX_FAST_LEVEL],
    },
    {
      id: "inPairs",
      from: 150_000,
      levels: [MINX_FAST_LEVEL, MINX_LEVEL],
    },
    { id: "nextPair", from: 0, levels: [MINX_FAST_LEVEL] },
  ],
};

// Gives nothing until there are enough solves. The step is missing when all the
// lessons are done.
export const getAdvice = (solves, doneSteps, cubeSize) => {
  const average = getAverage(solves, SOLVES_NEEDED);
  if (average === null) return null;
  const { id, levels } = ADVICE[cubeSize].find(({ from }) => average >= from);
  const lesson = levels
    .flatMap((level) => LESSONS.filter((lesson) => lesson.level === level))
    .find((lesson) => !isLessonDone(lesson, doneSteps));
  return { id, average, step: lesson && getNextStep(lesson, doneSteps) };
};
