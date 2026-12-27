import { describe, expect, it } from "vitest";
import {
  SOLVED_STATE,
  formatMove,
  getState,
  isSolvedHoweverHeld,
  makeCube,
  makeScramble,
  turnState,
  viewSquare1,
} from "./square1Moves.js";
import { solveSquare1 } from "./square1Solver.js";
import { SQUARE1_STAGES } from "./square1Stages.js";

const joinParts = (parts) => parts.map(({ moves }) => moves).join(" ");
const makeSetup = () => makeScramble().map(formatMove).join(" ");

const countReached = (moves) => {
  const view = viewSquare1(makeCube(moves));
  const next = SQUARE1_STAGES.findIndex(({ isReached }) => !isReached(view));
  return next < 0 ? SQUARE1_STAGES.length : next;
};

describe("the solver for a Square-1", () => {
  it("solves every one", () => {
    const slashes = [];
    for (let count = 0; count < 150; count++) {
      const setup = makeSetup();
      const parts = solveSquare1(makeCube(setup));
      const moves = joinParts(parts);
      expect(isSolvedHoweverHeld(makeCube(`${setup} ${moves}`))).toBe(true);
      expect(parts.every((part) => part.note.id && part.moves)).toBe(true);
      slashes.push(moves.split("/").length - 1);
    }
    // About as long as in the lessons.
    expect(Math.max(...slashes)).toBeLessThan(90);
  });

  it("goes on from every stage", () => {
    SQUARE1_STAGES.forEach(({ id, makeMix }, index) => {
      for (let count = 0; count < 25; count++) {
        const setup = makeMix();
        expect(countReached(setup)).toBeGreaterThanOrEqual(index);
        const moves = joinParts(solveSquare1(makeCube(setup), id));
        expect(countReached(`${setup} ${moves}`)).toBeGreaterThan(index);
      }
    });
  });

  it("does not touch one that is solved", () => {
    expect(solveSquare1(makeCube(""))).toEqual([]);
    expect(getState(viewSquare1(makeCube("")))).toEqual(SOLVED_STATE);
    expect(turnState(SOLVED_STATE, "")).toEqual(SOLVED_STATE);
  });
});
