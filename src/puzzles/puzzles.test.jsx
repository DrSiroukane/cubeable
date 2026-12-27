// A list of all that a puzzle needs. Whoever adds one to puzzles.js finds here what is
// still missing.
import { render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import CubeSizePicker from "../ui/CubeSizePicker";
import { SESSIONS } from "../features/coach/sessions";
import PuzzleIcon from "../ui/PuzzleIcon";
import { getPuzzleName } from "../ui/puzzleName";
import { LESSONS, PUZZLES, PUZZLE_LEVELS } from "../lessons/lessons";
import {
  app,
  coach,
  lessons as lessonTexts,
  own,
  sheet,
  timer,
  ui,
} from "../localization/words";
import OwnCubeScreen from "../features/own/OwnCubeScreen";
import {
  OWN_SIZES,
  chooseOwnSize,
  findSetup,
  getOwnCube,
  saveCube,
} from "../features/own/ownCube";
import SheetScreen from "../features/sheet/SheetScreen";
import { getSheetsOf } from "../features/sheet/sheets";
import { METHODS } from "../cube/solveMethods";
import CubeNet from "../features/timer/CubeNet";
import { getAdvice } from "../features/timer/advice";
import { readTurns } from "../features/timer/readTurns";
import { planStart } from "../features/timer/startHint";
import {
  TIMER_SIZES,
  canMix,
  makeTimerScramble,
} from "../features/timer/timerScramble";
import CaseIcon from "../features/trainer/CaseIcon";
import { TRAINER_SETS, TRAINER_SIZES } from "../features/trainer/trainerCases";
import {
  ALL_PUZZLES,
  CUBE_SIZES,
  OTHER_PUZZLES,
  getOther,
  getWordsOf,
  isOther,
} from "./puzzles";
import { SHAPE_MAKERS } from "./shapes";
import { OTHER_SOLVERS } from "./solvers";

// All icons together are too many files for a test, and none of them matters here.
vi.mock("@mui/icons-material", () => {
  const isIcon = (name) => /^[A-Z]/.test(name);
  return new Proxy(
    {},
    {
      has: (_icons, name) => isIcon(name),
      get: (_icons, name) => (isIcon(name) ? () => null : undefined),
    }
  );
});

// More than one shape, so that it is not an empty picture.
const expectPicture = (element) => {
  const { container, unmount } = render(element);
  expect(
    container.querySelectorAll("svg :is(rect, path, polygon)").length
  ).toBeGreaterThan(3);
  unmount();
};

const makeMix = ({ moves }) =>
  moves.makeScramble().map(moves.formatMove).join(" ");

const PARTS = {
  "a name and texts": (puzzle) => {
    const texts = {
      name: getPuzzleName(puzzle),
      "ui.shortNames": getWordsOf(ui.shortNames, puzzle),
      "ui.lostWithReal": getWordsOf(ui.lostWithReal, puzzle),
      "ui.otherLayers": getWordsOf(ui.otherLayers, puzzle),
      "coach.checkEach": getWordsOf(coach.checkEach, puzzle),
      timer: getWordsOf(timer, puzzle),
      own: getWordsOf(own, puzzle),
      sheet: getWordsOf(sheet, puzzle),
    };
    for (const screen of ["cube", "own", "replay"]) {
      const id = `${screen}${puzzle}`;
      texts[`app.screens.${id}`] = app.screens[id]?.title;
    }
    const missing = Object.keys(texts).filter((name) => !texts[name]);
    expect(missing).toEqual([]);
  },

  "moves that can be made and taken back": (puzzle) => {
    const { moves, getSolved } = getOther(puzzle);
    const { invertAlgorithm, isSolvedHoweverHeld, makeCube } = moves;
    expect(isSolvedHoweverHeld(getSolved())).toBe(true);
    const mix = makeMix(getOther(puzzle));
    expect(isSolvedHoweverHeld(makeCube(mix))).toBe(false);
    const andBack = `${mix} ${invertAlgorithm(mix)}`;
    expect(isSolvedHoweverHeld(makeCube(andBack))).toBe(true);
  },

  "a word for each key": (puzzle) => {
    const names = getWordsOf(ui.otherLayers, puzzle);
    const keys = [...(getOther(puzzle).keys ?? "")];
    expect(keys.filter((key) => !names?.[key])).toEqual([]);
  },

  "a solver for each method": (puzzle) => {
    const other = getOther(puzzle);
    const { makeCube, isSolvedHoweverHeld } = other.moves;
    expect(METHODS[puzzle]).toEqual(other.methods);
    expect(OTHER_SOLVERS).toHaveProperty(puzzle);
    const mix = makeMix(other);
    for (const method of other.methods) {
      const solution = OTHER_SOLVERS[puzzle][method](makeCube(mix));
      const moves =
        method === "computer"
          ? solution
          : solution.map((part) => part.moves).join(" ");
      expect(isSolvedHoweverHeld(makeCube(`${mix} ${moves}`))).toBe(true);
    }
  },

  "a shape in 3D": (puzzle) => {
    expect(SHAPE_MAKERS[puzzle]).toEqual(expect.any(Function));
  },

  "lessons for beginners and a faster way": (puzzle) => {
    expect(PUZZLES).toContain(puzzle);
    expect(PUZZLE_LEVELS[puzzle].length).toBeGreaterThan(1);
    for (const level of PUZZLE_LEVELS[puzzle]) {
      const lessons = LESSONS.filter((lesson) => lesson.level === level);
      expect(lessons.length).toBeGreaterThan(0);
      lessons.forEach(({ id }) => expect(lessonTexts[id].title).toBeTruthy());
    }
  },

  "a scramble, its picture and a hint in the timer": async (puzzle) => {
    expect(TIMER_SIZES).toContain(puzzle);
    const scramble = await makeTimerScramble(puzzle);
    expect(canMix(puzzle, scramble)).toBe(true);
    expect(canMix(puzzle, "no turns")).toBe(false);
    expect(readTurns(scramble, puzzle).turns).toBe(scramble);
    expectPicture(<CubeNet cubeSize={puzzle} scramble={scramble} />);
    expect(planStart(puzzle, scramble).kind).not.toBe("big");
  },

  "advice about what to learn next": (puzzle) => {
    const solves = Array.from({ length: 50 }, () => ({ time: 1e6 }));
    expect(getAdvice(solves, [], puzzle).step).toBeTruthy();
  },

  "cases to train, with pictures": (puzzle) => {
    expect(TRAINER_SIZES).toContain(puzzle);
    const sets = TRAINER_SETS.filter(({ cubeSize }) => cubeSize === puzzle);
    expect(sets.length).toBeGreaterThan(0);
    expectPicture(<CaseIcon trainerCase={sets[0].cases[0]} />);
  },

  "a screen for the user's own one": async (puzzle) => {
    expect(OWN_SIZES).toContain(puzzle);
    chooseOwnSize(puzzle);
    const other = getOther(puzzle);
    // Its colours give the moves that make it, and these give the same colours.
    const read = (setup) => {
      saveCube(other.moves.makeCube(setup), setup);
      return getOwnCube().stickers[puzzle];
    };
    const stickers = read(makeMix(other));
    expect(read(await findSetup(stickers, puzzle))).toEqual(stickers);
    expectPicture(<OwnCubeScreen onBack={vi.fn()} onOpenSolution={vi.fn()} />);
  },

  "sheets to print": (puzzle) => {
    expect(getSheetsOf(puzzle).length).toBeGreaterThan(0);
    expectPicture(<SheetScreen puzzle={puzzle} onBack={vi.fn()} />);
  },

  "sessions for a class": (puzzle) => {
    expect(SESSIONS.some((session) => session.puzzle === puzzle)).toBe(true);
  },

  "a small picture": (puzzle) => {
    expectPicture(<PuzzleIcon puzzle={puzzle} />);
  },
};

describe.each(OTHER_PUZZLES)("%s", (puzzle) => {
  it.each(Object.entries(PARTS))("has %s", (_name, check) => check(puzzle));
});

describe("all puzzles", () => {
  it("can be chosen", () => {
    const { getAllByRole } = render(
      <CubeSizePicker sizes={ALL_PUZZLES} value={3} onChange={vi.fn()} />
    );
    expect(getAllByRole("button")).toHaveLength(ALL_PUZZLES.length);
  });

  it("knows cubes from the others", () => {
    expect(CUBE_SIZES.some(isOther)).toBe(false);
    expect(OTHER_PUZZLES.every(isOther)).toBe(true);
    expect(getWordsOf(app, 3)).toBeUndefined();
  });

  it("does not mix up two of them", () => {
    for (const key of ["words", "shortId"]) {
      const names = OTHER_PUZZLES.map((puzzle) => getOther(puzzle)[key]);
      expect(new Set(names).size).toBe(names.length);
    }
  });
});
