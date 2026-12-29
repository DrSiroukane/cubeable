// All the cheat sheets. Those of the beginner methods have stages with instructions. The
// others are lists of cases, with the pictures and the moves of the trainer.
import { splitAlgorithm } from "../../lessons/algorithmParts.js";
import { HAND_LEVEL } from "../../lessons/handLessons.js";
import { BLIND_PUZZLES, LEVELS } from "../../lessons/lessons.js";
import { TOPICS } from "../../lessons/topics.js";
import { getLanguage } from "../../localization/words.js";
import {
  MINX_FAST_LEVEL,
  MINX_LEVEL,
} from "../../puzzles/megaminx/minxLessons.js";
import { MEGAMINX } from "../../puzzles/megaminx/minxMoves.js";
import {
  PYRAMID_FAST_LEVEL,
  PYRAMID_LEVEL,
} from "../../puzzles/pyramid/pyramidLessons.js";
import { PYRAMID } from "../../puzzles/pyramid/pyramidMoves.js";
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
import { TRAINER_GROUPS } from "../trainer/trainerCases.js";
import { FAST_STAGES } from "./fastStages.js";
import { LETTER_SHEETS } from "./letterSheets.js";
import { BIG_STAGES, HUGE_STAGES, MINI_STAGES } from "./otherStages.js";
import { FAST_MINX_SHEET_STAGES, MINX_SHEET_STAGES } from "./minxStages.js";
import { PYRAMID_SHEET_STAGES } from "./pyramidStages.js";
import { SHEET_PAGES } from "./sheetStages.js";
import { SKEWB_SHEET_STAGES } from "./skewbStages.js";
import { SQUARE1_SHEET_STAGES } from "./square1Stages.js";
import { HUGE_YAU_STAGES, YAU_STAGES } from "./yauStages.js";

// The lessons on each page, so that no page ends in the middle of one. before: a page with
// instructions that comes first. isRoomy: bigger pictures, also with many cases.
const LISTS = [
  {
    id: "lastLayer",
    puzzle: 3,
    level: 2,
    before: { id: "fastLayers", stages: FAST_STAGES },
    pages: [["fastYellowCross", "yellowFace", "lastCorners", "lastEdges"]],
  },
  {
    id: "lastPieces",
    puzzle: 3,
    level: 3,
    pages: [
      ["lastCorners", "lastEdges", "finishedSide", "onlyCorners"],
      ["countPairs", "firstGs", "lastGs"],
    ],
    // It comes again under its own name.
    without: ["lastCorners/diagonal"],
  },
  {
    id: "wholeTop",
    puzzle: 3,
    level: 4,
    pages: [
      ["yellowFace", "fourMoves", "wideSunes"],
      ["twoCrosses", "fish", "fourForOne", "wAndC", "knightMoves"],
      ["cornersDone", "noCorners", "awkward", "lastDots"],
    ],
  },
  {
    id: "fullPairs",
    puzzle: 3,
    level: 35,
    pages: [
      ["pairs", "pairsApart", "pairsAlike", "pairsWhiteUp"],
      ["pairsWhiteUpMore", "pairsCornerIn", "pairsEdgeIn", "pairsBothIn"],
    ],
  },
  {
    id: "topCorners",
    puzzle: 3,
    level: 10,
    pages: [
      ["cornersTwoSides", "cornersLights", "cornersT", "cornersBowTie"],
      ["cornersOneSide", "cornersSune", "cornersAntisune"],
    ],
  },
  {
    id: "winterTop",
    puzzle: 3,
    level: 12,
    pages: [
      ["winterInserts", "winterSunes"],
      ["winterLeft", "winterHelpers"],
    ],
  },
  {
    id: "oneHand",
    puzzle: 3,
    level: HAND_LEVEL,
    pages: [["handEdges", "handMiddle", "handLeft", "handLast"]],
  },
  { id: "mini", puzzle: 2, level: 6, pages: [["miniTop", "miniEnds"]] },
  {
    id: "pyraFast",
    puzzle: PYRAMID,
    level: PYRAMID_FAST_LEVEL,
    pages: [["pyraEdges"]],
  },
  {
    id: "skewbFast",
    puzzle: SKEWB,
    level: SKEWB_FAST_LEVEL,
    pages: [["skewbTwist", "skewbRow", "skewbFive"]],
  },
  {
    id: "square1Fast",
    puzzle: SQUARE1,
    level: SQUARE1_FAST_LEVEL,
    pages: [["sq1Colours", "sq1BothCorners", "sq1BothEdges"]],
  },
  {
    id: "minxFast",
    isRoomy: true,
    puzzle: MEGAMINX,
    level: MINX_FAST_LEVEL,
    before: { id: "minxFastLayers", stages: FAST_MINX_SHEET_STAGES },
    pages: [
      ["minxFace", "minxFaceMore", "minxFaceLast"],
      ["minxLastCorners", "minxLastEdges"],
    ],
  },
];

const findGroup = (lessonId, without = []) => {
  const { cases } = TRAINER_GROUPS.find((group) => group.lessonId === lessonId);
  return { lessonId, cases: cases.filter(({ id }) => !without.includes(id)) };
};

// Those with instructions. letters: the ones that are new to somebody who knows a 3x3.
// Without them, all letters are explained with pictures. isDense: smaller pictures, for
// many cases on a page.
const METHODS = [
  { id: "beginner", puzzle: 3, level: 1, pages: SHEET_PAGES },
  {
    id: "miniBeginner",
    puzzle: 2,
    level: 5,
    pages: [{ id: "miniWhole", stages: MINI_STAGES }],
  },
  {
    id: "pyraBeginner",
    puzzle: PYRAMID,
    level: PYRAMID_LEVEL,
    pages: [{ id: "pyraWhole", stages: PYRAMID_SHEET_STAGES }],
  },
  {
    id: "skewbBeginner",
    puzzle: SKEWB,
    level: SKEWB_LEVEL,
    pages: [
      { id: "skewbWhite", stages: SKEWB_SHEET_STAGES.slice(0, 2) },
      { id: "skewbYellow", stages: SKEWB_SHEET_STAGES.slice(2) },
    ],
  },
  {
    id: "square1Beginner",
    puzzle: SQUARE1,
    level: SQUARE1_LEVEL,
    pages: [
      { id: "square1Shape", stages: SQUARE1_SHEET_STAGES.slice(0, 2) },
      { id: "square1Colours", stages: SQUARE1_SHEET_STAGES.slice(2) },
    ],
  },
  {
    id: "minxBeginner",
    puzzle: MEGAMINX,
    level: MINX_LEVEL,
    pages: [
      { id: "minxLower", stages: MINX_SHEET_STAGES.slice(0, 3) },
      { id: "minxUpwards", stages: MINX_SHEET_STAGES.slice(3, 6) },
      { id: "minxTop", stages: MINX_SHEET_STAGES.slice(6) },
    ],
  },
  {
    id: "big",
    puzzle: 4,
    level: 7,
    letters: ["r", "l", "u", "x"],
    pages: [
      { id: "bigParts", stages: BIG_STAGES.slice(0, 3) },
      { id: "bigEnd", stages: BIG_STAGES.slice(3) },
    ],
  },
  {
    id: "huge",
    puzzle: 5,
    level: 8,
    letters: ["r", "l", "u", "d", "M", "x"],
    pages: [
      { id: "hugeParts", stages: HUGE_STAGES.slice(0, 2) },
      { id: "hugeEnd", stages: HUGE_STAGES.slice(2) },
    ],
  },
  {
    id: "yau",
    puzzle: 4,
    level: 9,
    letters: ["r", "l", "u", "x"],
    pages: [
      { id: "yauParts", stages: YAU_STAGES.slice(0, 3) },
      { id: "yauEnd", stages: YAU_STAGES.slice(3) },
    ],
  },
  {
    id: "hugeYau",
    puzzle: 5,
    level: 11,
    isDense: true,
    letters: ["r", "l", "u", "d", "M", "x"],
    pages: [
      { id: "hugeYauParts", stages: HUGE_YAU_STAGES.slice(0, 3) },
      { id: "hugeYauEnd", stages: HUGE_YAU_STAGES.slice(3) },
    ],
  },
];

export const SHEETS = [
  ...METHODS,
  ...LETTER_SHEETS,
  ...LISTS.map(({ before, pages, without, ...list }) => ({
    ...list,
    isList: true,
    pages: [
      ...(before ? [before] : []),
      ...pages.map((lessonIds, index) => ({
        id: index,
        groups: lessonIds.map((lessonId) => findGroup(lessonId, without)),
      })),
    ],
  })),
];

export const SHEET_PUZZLES = [...new Set(SHEETS.map(({ puzzle }) => puzzle))];

export const getSheetsOf = (puzzle) =>
  SHEETS.filter((sheet) => sheet.puzzle === puzzle).sort(
    (one, other) => LEVELS.indexOf(one.level) - LEVELS.indexOf(other.level)
  );

// What cubers call the cases whose names in the app only say what they look like.
const SHORT_NAMES = {
  "lastCorners/same": "T",
  "lastCorners/diagonal": "Y",
  "lastEdges/frontToRight": "Ua",
  "lastEdges/frontToLeft": "Ub",
  "lastEdges/opposite": "H",
  "lastEdges/neighbours": "Z",
  "handEdges/frontToRight": "Ua",
  "handEdges/frontToLeft": "Ub",
  "handEdges/opposite": "H",
  "handEdges/neighbours": "Z",
  "handLast/aBack": "Aa",
  "handLast/aRight": "Ab",
  "handLast/jLeft": "Ja",
  "handLast/rLeft": "Ra",
  "handLast/nLeft": "Nb",
};

export const getShortName = (caseId) => SHORT_NAMES[caseId];

// The letters of the moves that turn more than one layer, or the whole cube.
const OTHER_LETTERS = ["r", "l", "f", "M", "x", "y"];

export const findOtherLetters = ({ letters, pages, puzzle }) => {
  // Those of a Skewb and a Megaminx have their own words, and a Square-1 has numbers.
  if ([SKEWB, SQUARE1, MEGAMINX].includes(puzzle)) return [];
  if (letters) return letters;
  const used = pages
    .flatMap(({ groups = [] }) => groups)
    .flatMap(({ cases }) => cases)
    .map(({ algorithm }) => algorithm)
    .join(" ");
  return OTHER_LETTERS.filter((letter) => used.includes(letter));
};

// The coloured move triggers that appear anywhere on a sheet, in display order.
const TRIGGER_ORDER = ["rightHand", "leftHand", "hammer", "lift"];

const collectMoves = ({ pages }) =>
  pages.flatMap((page) => [
    ...(page.stages ?? []).flatMap(({ moves, cases }) => [
      moves,
      ...cases.map((one) => one.moves),
    ]),
    ...(page.groups ?? []).flatMap(({ cases }) =>
      cases.map(({ algorithm }) => algorithm)
    ),
    ...(page.sections ?? []).flatMap(({ swap, repair }) => [swap, repair]),
  ]);

export const SITE_URL = "https://drsiroukane.github.io/cubeable/";

export const getPuzzleUrl = (puzzle, language = getLanguage()) => {
  const langPrefix = language === "en" ? "" : `${language}/`;
  if (BLIND_PUZZLES.includes(puzzle)) {
    return `${SITE_URL}${langPrefix}blindfolded/`;
  }
  const topic = Object.entries(TOPICS).find(([, one]) => one.puzzle === puzzle);
  return topic
    ? `${SITE_URL}${langPrefix}${topic[0]}/`
    : `${SITE_URL}${langPrefix}`;
};

export const findSheetTriggers = (shown) => {
  if (shown.puzzle === SQUARE1) return [];
  const found = new Set(
    collectMoves(shown)
      .filter(Boolean)
      .flatMap((moves) => splitAlgorithm(moves))
      .map(({ colour }) => colour)
      .filter(Boolean)
  );
  return TRIGGER_ORDER.filter((colour) => found.has(colour));
};
