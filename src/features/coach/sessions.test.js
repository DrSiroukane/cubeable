import { describe, expect, it } from "vitest";
import {
  getPuzzle,
  isExercise,
  isGoalReached,
  makeCase,
} from "../../lessons/lessons";
import { LANGUAGES } from "../../localization/words";
import {
  invertAlgorithm,
  makeCube as makeMinx,
} from "../../puzzles/megaminx/minxMoves";
import { makeCube } from "../../puzzles/pyramid/pyramidMoves";
import { makeCube as makeSkewb } from "../../puzzles/skewb/skewbMoves";
import { makeCube as makeSquare1 } from "../../puzzles/square1/square1Moves";
import {
  SWAP_ACROSS,
  SWAP_BOTH_CORNERS,
  SWAP_NONE_BELOW,
  SWAP_NONE_ON_TOP,
  SWAP_ONE_PAIR,
} from "../../puzzles/square1/square1Stages";
import { makeCube as makeCube3 } from "../../logic/moves3x3";
import { FULL_PAIRS } from "../../solvers/fullPairs";
import { SESSIONS, countMinutes, makeSlides } from "./sessions";
import { formatLeft } from "./useCountdown";

const makeCaseCube = (step) => makeCube(makeCase(step).setup);

describe("the sessions for a coach", () => {
  it("only have steps of their puzzle, each one once", () => {
    const keys = SESSIONS.flatMap(({ puzzle, rounds }) =>
      rounds.flatMap(({ show, goal }) => {
        expect(show.length).toBeGreaterThan(0);
        for (const step of [...show, goal]) {
          expect(getPuzzle(step.lesson)).toBe(puzzle);
        }
        expect(goal.moves).toBeUndefined();
        expect(isExercise(goal)).toBe(false);
        return show.map(({ key }) => key);
      })
    );
    expect(new Set(keys).size).toBe(keys.length);
  });

  it("show what everybody should reach, and not the problem", () => {
    const { rounds } = SESSIONS.find(({ id }) => id === "pyraLast");
    expect(isGoalReached("pyraPlaces", makeCaseCube(rounds[0].goal))).toBe(
      true
    );
    expect(isGoalReached("pyraFlip", makeCaseCube(rounds[1].goal))).toBe(true);

    const isSkewbReached = (sessionId, stageId, round) => {
      const session = SESSIONS.find(({ id }) => id === sessionId);
      const { setup } = makeCase(session.rounds[round].goal);
      return isGoalReached(stageId, makeSkewb(setup));
    };
    expect(isSkewbReached("skewbMeet", "skewbStart", 1)).toBe(true);
    expect(isSkewbReached("skewbLayer", "skewbLayer", 1)).toBe(true);
    expect(isSkewbReached("skewbLast", "skewbCorners", 0)).toBe(true);
    expect(isSkewbReached("skewbLast", "skewbSides", 1)).toBe(true);

    const isSquare1Reached = (sessionId, stageId, round) => {
      const session = SESSIONS.find(({ id }) => id === sessionId);
      const { setup = "" } = makeCase(session.rounds[round].goal);
      return isGoalReached(stageId, makeSquare1(setup));
    };
    expect(isSquare1Reached("square1Shape", "sq1Star", 0)).toBe(true);
    expect(isSquare1Reached("square1Shape", "sq1Shape", 1)).toBe(true);
    expect(isSquare1Reached("square1White", "sq1Corners", 0)).toBe(true);
    expect(isSquare1Reached("square1White", "sq1Edges", 1)).toBe(true);
    expect(isSquare1Reached("square1Last", "sq1Places", 0)).toBe(true);
    expect(isSquare1Reached("square1Last", "sq1Middle", 1)).toBe(true);

    for (const [sessionId, ...stages] of [
      ["minxMeet", null, "minxStar"],
      ["minxLower", "minxCorners", "minxEdges"],
      ["minxSides", "minxSides", "minxSides"],
      ["minxUpper", "minxUpper", "minxRing"],
      ["minxLast", "minxTopEdges", "minxTwist"],
      ["minxWhole", "minxTwist"],
      ["minxFastPairs", "minxPairs", "minxUpperPairs"],
      ["minxFastFace", "minxFace", "minxFace"],
      ["minxFastLast", "minxLastCorners", "minxLastEdges"],
    ]) {
      const session = SESSIONS.find(({ id }) => id === sessionId);
      expect(session.rounds).toHaveLength(stages.length);
      session.rounds.forEach(({ goal }, index) => {
        if (!stages[index]) return;
        const { setup = "" } = makeCase(goal);
        const isReached = isGoalReached(stages[index], makeMinx(setup));
        expect([sessionId, index, isReached]).toEqual([sessionId, index, true]);
      });
    }
  });

  it("have tasks for two with a Megaminx that end with it solved", async () => {
    const { coach } = await LANGUAGES.en.load();
    const [pairs, face, last] = [
      ["minxFastPairs", 0],
      ["minxFastFace", 0],
      ["minxFastLast", 0],
    ].map(([id, round]) =>
      coach.sessions[id].rounds[round].task
        .match(/`[^`]+`/g)
        .map((moves) => moves.replaceAll("`", ""))
    );
    const isSolved = (moves) => isGoalReached("minxTwist", makeMinx(moves));
    const check = (makers, solvers) =>
      makers.forEach((maker, index) => {
        expect(solvers[index]).toBe(invertAlgorithm(maker));
        expect(isSolved(maker)).toBe(false);
        expect(isSolved(`${maker} ${solvers[index]}`)).toBe(true);
      });
    check(pairs.slice(0, 2), pairs.slice(2));
    check(face, face.toReversed());
    check(last.slice(0, 1), last.slice(1));
    // Done twice, it goes the other way round, and three times is once around.
    const [edges] = coach.sessions.minxFastLast.rounds[1].task.match(/`[^`]+`/);
    const moves = edges.replaceAll("`", "");
    expect(isSolved(`${moves} ${moves}`)).toBe(false);
    expect(isSolved(`${moves} ${moves} ${moves}`)).toBe(true);
  });

  // Each task begins with a solved puzzle: one makes a case, and the other one solves it.
  it("make cases that the algorithms of the faster ways solve", async () => {
    const { coach } = await LANGUAGES.en.load();
    const check = ([sessionId, round], stageId, make, pairs) => {
      const { task } = coach.sessions[sessionId].rounds[round];
      for (const [before, moves] of pairs) {
        for (const part of [before, moves].join(" z2 ").split(" z2 ")) {
          expect(task).toContain(`\`${part}\``);
        }
        expect(isGoalReached(stageId, make(before))).toBe(false);
        expect(isGoalReached(stageId, make(`${before} ${moves}`))).toBe(true);
      }
    };
    const twice = (moves) => [moves, moves];

    const round = ["R U R' U R U R'", "R U' R' U' R U' R'"];
    check(["pyraFast", 0], "pyraEdges", makeCube, [
      round,
      [...round].reverse(),
    ]);
    const { pyraFast } = coach.sessions;
    const makers = pyraFast.rounds[1].task.match(/`[^`]+`/g);
    const solvers = ["R' L' U' L U R", "L R U R' U' L'", "R' L R L' U L' U' L"];
    expect(makers).toHaveLength(solvers.length);
    makers.forEach((maker, index) => {
      const made = maker.replaceAll("`", "");
      const solved = `${made} ${solvers[index]}`;
      expect(isGoalReached("pyraEdges", makeCube(made))).toBe(false);
      expect(isGoalReached("pyraEdges", makeCube(solved))).toBe(true);
    });

    check(["fullPairs", 0], "pairs", makeCube3, [
      ["R U' R' U' R U' R' U", FULL_PAIRS.rightLeftOther],
      ["R U R' U2 R U' R' U", FULL_PAIRS.frontBackSame],
    ]);
    check(["fullPairs", 1], "pairs", makeCube3, [
      ["R U R' U' R U R'", FULL_PAIRS.frontCornerRight],
      ["R U' R' U2 R U' R' U'", FULL_PAIRS.rightEdgeSolved],
    ]);

    check(["oneHand", 1], "pairs", makeCube3, [
      ["R U R' U'", "U R U' R'"],
      ["R' U' R", "R' U R"],
    ]);

    const twist = "R U' R' B x";
    const untwist = "x' B' R U R'";
    const isSolved = (moves) => isGoalReached("skewbFive", makeSkewb(moves));
    expect(isSolved(untwist)).toBe(false);
    expect(isSolved(`${untwist} ${twist}`)).toBe(true);
    expect(isSolved(`${untwist} ${untwist} ${twist}`)).toBe(false);
    expect(isSolved(`${untwist} ${untwist} ${twist} ${twist}`)).toBe(true);
    check(["skewbFastCentres", 0], "skewbFive", makeSkewb, [
      twice("L R L' R' z2 R L R' L'"),
    ]);
    check(["skewbFastCentres", 1], "skewbFive", makeSkewb, [
      twice("R U L U' L' U' R' U"),
      twice("L' U' R' U R U L U'"),
    ]);

    check(["square1FastCorners", 0], "sq1Middle", makeSquare1, [
      [
        "(0,-1) / (3,0) / (1,1) / (-3,0) / (-1,0)",
        "(1,0) / (3,0) / (-1,-1) / (-3,0) / (0,1)",
      ],
    ]);
    for (const moves of [
      SWAP_BOTH_CORNERS,
      SWAP_ACROSS,
      SWAP_NONE_ON_TOP,
      SWAP_NONE_BELOW,
      SWAP_ONE_PAIR,
    ]) {
      expect(isGoalReached("sq1Middle", makeSquare1(moves))).toBe(false);
      expect(isGoalReached("sq1Middle", makeSquare1(`${moves} ${moves}`))).toBe(
        true
      );
    }
    check(["square1FastEdges", 0], "sq1Middle", makeSquare1, [
      twice("(1,-3) / (0,3) / (-1,-1) / (1,-2) / (-1,3)"),
      twice("(1,0) / (5,-1) / (-5,1) / (5,0)"),
    ]);
  });

  it("come with the easier ones first", () => {
    for (const puzzle of new Set(SESSIONS.map((one) => one.puzzle))) {
      const kinds = SESSIONS.filter((one) => one.puzzle === puzzle).map(
        ({ isFaster = false }) => isFaster
      );
      expect(kinds).toEqual([...kinds].sort());
    }
  });

  it("fit into an hour", () => {
    for (const session of SESSIONS) {
      expect(countMinutes(session)).toBeGreaterThanOrEqual(25);
      expect(countMinutes(session)).toBeLessThanOrEqual(60);
    }
  });

  it("have words for every round in each language", async () => {
    for (const { load } of Object.values(LANGUAGES)) {
      const { coach } = await load();
      expect(Object.keys(coach.sessions)).toEqual(SESSIONS.map(({ id }) => id));
      for (const { id, rounds } of SESSIONS) {
        expect(coach.sessions[id].rounds.length).toBe(rounds.length);
      }
    }
  });

  it("end each round with a task", () => {
    const slides = makeSlides(SESSIONS[1]);
    expect(slides.map(({ inRound }) => inRound)).toEqual([
      0, 0, 0, 0, 0, 0, 0, 1, 1, 1,
    ]);
    expect(slides[6].round).toBe(0);
    expect(slides[5].round).toBeUndefined();
    expect(slides.at(-1).round).toBe(1);
  });

  it("show the time that is left", () => {
    expect([600, 61, 9, 0].map(formatLeft)).toEqual([
      "10:00",
      "1:01",
      "0:09",
      "0:00",
    ]);
  });
});
