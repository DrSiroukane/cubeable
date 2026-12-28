import { describe, expect, it } from "vitest";
import { invertAlgorithm, makeCube } from "../logic/moves3x3.js";
import { getSheetsOf } from "../features/sheet/sheets.js";
import { lessons as words } from "../localization/en/en.js";
import { SWAP_RIGHT_CORNERS } from "../solvers/algorithms.js";
import { ALL_LETTERS, LETTER_SETS } from "../solvers/blindLetters.js";
import {
  BLIND_WAYS,
  getLetterMoves,
  getMovesOfLetters,
  isOdd,
  solveBlindT,
  solveBlindWholeT,
} from "../solvers/blindSolver.js";
import { isStageReached } from "../solvers/stages.js";
import { EASY_T_CORNERS } from "./blindTLessons.js";
import { PUZZLE_LEVELS, STEPS, isExtra, makeCase } from "./lessons.js";

const { tCorners, corners, edges } = LETTER_SETS;
const { turns, swap } = BLIND_WAYS.tCorners;
const USED = ALL_LETTERS.filter((letter) => !tCorners.isOfStart(letter));

const MOVES = [
  ...[..."URLFBD"].flatMap((face) => [face, `${face}'`, `${face}2`]),
  ...["M", "l", "d'", "y", "x'", "z2"],
];

const mix = () =>
  Array.from(
    { length: 22 },
    () => MOVES[Math.floor(Math.random() * MOVES.length)]
  ).join(" ");

const readCorners = (algorithm) => tCorners.readLetters(makeCube(algorithm));
const readEdges = (algorithm) => edges.readLetters(makeCube(algorithm));
const getMoves = (parts) => parts.map(({ moves }) => moves).join(" ");
const findStep = (key) => STEPS.find((step) => step.key === key);

describe("the letters of the T method", () => {
  it("are those of the corners, but begin at C", () => {
    expect(tCorners.LETTERS).toEqual(corners.LETTERS);
    expect(tCorners.START_LETTER).toBe("C");
    expect(ALL_LETTERS.filter(tCorners.isOfStart).join("")).toBe("CJM");
    expect(Object.keys(turns).sort()).toEqual(USED);
  });

  it("have one algorithm for both kinds of pieces", () => {
    expect(swap).toBe(SWAP_RIGHT_CORNERS);
    expect(BLIND_WAYS.edges.swap).toBe(swap);
    // C and B of the corners, and B and D of the edges.
    expect(readCorners(swap)).toEqual(tCorners.swapWith(readCorners(""), "B"));
    expect(readEdges(swap)).toEqual(edges.swapWith(readEdges(""), "D"));
  });

  it.each(USED)("solve one corner each: %s", (letter) => {
    const moves = getLetterMoves(letter, "tCorners");
    for (const setup of ["", mix(), mix()]) {
      expect(readCorners(`${setup} ${moves}`)).toEqual(
        tCorners.swapWith(readCorners(setup), letter)
      );
    }
    // Only the two edges of the algorithm change places.
    expect(readEdges(moves)).toEqual(readEdges(swap));
  });

  it.each(USED)("leave the start and both edges alone before: %s", (letter) => {
    const state = readCorners(turns[letter]);
    const ofEdges = readEdges(turns[letter]);
    for (const own of ["C", "J", "M"]) expect(state[own]).toBe(own);
    for (const own of ["B", "M", "D", "E"]) expect(ofEdges[own]).toBe(own);
    // The sticker of this letter is at B then.
    expect(state.B).toBe(letter);
  });

  it("have moves as the lessons say", () => {
    const { steps } = words.blindTCorners;
    const said = {};
    for (const { text } of Object.values(steps)) {
      for (const [, letter, moves] of text
        .join(" ")
        .matchAll(/\{(\w)\} needs `([^`]+)`/g)) {
        said[letter] = moves;
      }
    }
    expect(Object.keys(said).length).toBeGreaterThan(12);
    for (const [letter, moves] of Object.entries(said)) {
      expect(turns[letter], letter).toBe(moves);
    }
    for (const letter of EASY_T_CORNERS) {
      expect(turns[letter]).toMatch(/^(D[2']? ?)?(B[2']?)?$/);
    }
    expect(turns.P).toBe(`D2 ${turns.H}`);
  });
});

describe("solving with the T method", () => {
  it("works from any mix", () => {
    for (let i = 0; i < 40; i++) {
      const setup = mix();
      const cube = makeCube(setup);
      const ofCorners = `${setup} ${getMoves(solveBlindT(cube))}`;
      expect(isStageReached("blindCorners", makeCube(ofCorners)), setup).toBe(
        true
      );
      const parts = solveBlindWholeT(cube);
      const solved = makeCube(`${setup} ${getMoves(parts)}`);
      expect(isStageReached("blindOdd", solved), setup).toBe(true);
      const ofEdges = parts.filter(
        ({ note }) => note.letter && note.kind === "edges"
      );
      const repairs = parts.filter(({ stage }) => stage === "blindOdd");
      expect(repairs.map(({ moves }) => moves)).toEqual(
        isOdd(ofEdges) ? [swap] : []
      );
    }
  });

  it.each(["blindTSolve/full", "blindTWhole/turns"])(
    "goes on in the same way after each part: %s",
    (key) => {
      const step = findStep(key);
      for (let i = 0; i < 25; i++) {
        const { setup } = makeCase(step);
        const start = makeCube(setup);
        const solve = (made) =>
          step.lesson.solve(makeCube(made), undefined, undefined, start);
        const parts = solve(setup);
        const goal = key.includes("Whole") ? "blindOdd" : "blindCorners";
        parts.forEach((part, index) => {
          const made = `${setup} ${getMoves(parts.slice(0, index))}`;
          expect(solve(made)[0].moves).toBe(part.moves);
          // Also if the learner stops in the middle of a letter.
          const half = `${made} ${part.moves.split(" ").slice(0, 2).join(" ")}`;
          const end = makeCube(`${half} ${getMoves(solve(half))}`);
          expect(isStageReached(goal, end), half).toBe(true);
        });
      }
    }
  );

  it("needs a repair that only leaves what the corners put back", () => {
    const moves = `${getLetterMoves("L", "edges")} ${swap}`;
    expect(readCorners(moves)).toEqual(readCorners(""));
    expect(readEdges(`${moves} ${swap}`)).toEqual(
      edges.swapWith(readEdges(""), "L")
    );
  });
});

describe("the exercises with the T method", () => {
  const steps = STEPS.filter(({ lesson }) => lesson.level === 34);

  it("are an extra level right after the first way", () => {
    expect(PUZZLE_LEVELS.blind3.slice(0, 4)).toEqual([15, 16, 17, 34]);
    expect(steps.length).toBeGreaterThan(20);
    expect(steps.every(({ lesson }) => isExtra(lesson))).toBe(true);
    expect(getSheetsOf("blind3").map(({ id }) => id)[1]).toBe("blindT");
  });

  it("have cubes that their letters solve", () => {
    const tasks = steps.filter(({ task, count }) => task || count);
    expect(tasks).toHaveLength(8);
    for (const step of tasks) {
      for (let i = 0; i < 15; i++) {
        const { setup, letters } = makeCase(step);
        const cube = makeCube(setup);
        const ofCorners = letters.corners ?? letters;
        const state = tCorners.readLetters(cube);
        expect(tCorners.checkLetters(state, ofCorners).isDone, step.key).toBe(
          true
        );
        expect(ofCorners.length).toBeLessThanOrEqual(8);
        if (!letters.edges) continue;
        const ofEdges = edges.readLetters(cube);
        expect(edges.checkLetters(ofEdges, letters.edges).isDone).toBe(true);
        expect(isOdd(letters.edges)).toBe(isOdd(ofCorners));
        // Turning only works with help if the last edge is not the T perm alone.
        if (step.count) expect(letters.edges.at(-1)).not.toBe("D");
      }
    }
  });

  it("show what the lessons say", () => {
    const state = (key) => readCorners(makeCase(findStep(key)).setup);
    for (const [name, letter] of Object.entries({
      one: "O",
      two: "K",
      three: "A",
      right: "H",
      front: "D",
    })) {
      const key = `blindTCorners/${name}`;
      expect(tCorners.findLetters(state(key)).join(""), key).toBe(letter);
    }
    const whole = findStep("blindTWhole/watch");
    const start = makeCube(makeCase(whole).setup);
    expect(edges.findLetters(edges.readLetters(start))).toEqual(["L"]);
    expect(corners.isAllRight(readCorners(""))).toBe(true);
    expect(tCorners.findLetters(tCorners.readLetters(start))).toEqual(["O"]);
  });

  it("have one letter each when single letters are practised", () => {
    for (const { cases, key, isMemory } of steps) {
      if (!cases || isMemory) continue;
      for (const algorithm of cases) {
        const letters = tCorners.findLetters(
          readCorners(invertAlgorithm(algorithm))
        );
        expect(letters, `${key} ${algorithm}`).toHaveLength(1);
        expect(getMovesOfLetters(letters, "tCorners")).toBe(algorithm);
      }
    }
  });
});
