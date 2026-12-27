import { describe, expect, it } from "vitest";
import {
  getPuzzle,
  isExercise,
  isGoalReached,
  makeCase,
} from "../lessons/lessons";
import { LANGUAGES } from "../lessons/words";
import { makeCube } from "../pyramid/pyramidMoves";
import { makeCube as makeSkewb } from "../skewb/skewbMoves";
import { makeCube as makeSquare1 } from "../square1/square1Moves";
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
