import { describe, expect, it } from "vitest";
import {
  countStagesInView,
  getStage,
  isReachedInView,
  viewStickers,
} from "../../solvers/stages.js";
import {
  SKEWB_HOLDS,
  countTurnsAround,
  formatMove,
  getSolvedSkewb,
  invertAlgorithm,
  isMove,
  isSkewbView,
  isSolvedHoweverHeld,
  makeCube,
  makeScramble,
  parseMove,
  splitHalfTurn,
  turnSkewb,
} from "./skewbMoves.js";
import { solveSkewb, solveSkewbFast } from "./skewbSolver.js";
import {
  FAST_SKEWB_STAGES,
  MOVE_CENTRES,
  PUT,
  SKEWB_STAGES,
  TURN_CORNERS,
} from "./skewbStages.js";

// Always the same numbers, so that a test does not depend on luck.
const makeRandom = (seed) => () => {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
};

const SCRAMBLES = Array.from({ length: 300 }, (_, index) =>
  makeScramble(makeRandom(index + 1))
    .map(formatMove)
    .join(" ")
);

const solved = viewStickers(getSolvedSkewb());

const listMoved = (algorithm) => {
  const view = turnSkewb(solved, algorithm);
  return Object.keys(view)
    .filter((name) =>
      Object.entries(view[name]).some(([colour, face]) => colour !== face)
    )
    .sort();
};

describe("moves of a Skewb", () => {
  it("has eight corners and six centres", () => {
    const sizes = Object.values(solved).map((each) => Object.keys(each).length);
    expect(sizes.filter((size) => size === 3)).toHaveLength(8);
    expect(sizes.filter((size) => size === 1)).toHaveLength(6);
    expect(isSkewbView(solved)).toBe(true);
  });

  it.each([..."ULRB"])("%s moves half, and not the corner in front", (move) => {
    const moved = listMoved(move);
    expect(moved.filter((name) => name.length === 3)).toHaveLength(4);
    expect(moved.filter((name) => name.length === 1)).toHaveLength(3);
    expect(moved).not.toContain("URF");
    expect(isSolvedHoweverHeld(makeCube(`${move} ${move} ${move}`))).toBe(true);
    expect(isSolvedHoweverHeld(makeCube(`${move} ${move}`))).toBe(false);
    expect(countTurnsAround(move)).toBe(3);
  });

  it("turns clockwise when looking at the corner", () => {
    // Looking at the corner on the right, its three faces are right, back and below.
    expect(turnSkewb(solved, "R").DRB).toEqual({ D: "R", R: "B", B: "D" });
  });

  it("turns the whole Skewb like a cube", () => {
    expect(turnSkewb(solved, "y").F).toEqual({ F: "L" });
    expect(turnSkewb(solved, "x").F).toEqual({ F: "U" });
    expect(turnSkewb(solved, "z").U).toEqual({ U: "R" });
    expect(isSolvedHoweverHeld(makeCube("x y2 z'"))).toBe(true);
    expect(countTurnsAround("y")).toBe(4);
    expect(new Set(SKEWB_HOLDS).size).toBe(24);
    const views = SKEWB_HOLDS.map((hold) =>
      JSON.stringify(turnSkewb(solved, hold))
    );
    expect(new Set(views).size).toBe(24);
  });

  it("makes the same moves on the pieces and on the view", () => {
    for (const scramble of SCRAMBLES.slice(0, 20)) {
      const algorithm = `${scramble} x U z2 B' y`;
      expect(viewStickers(makeCube(algorithm))).toEqual(
        turnSkewb(solved, algorithm)
      );
    }
  });

  it("goes back with the opposite moves", () => {
    const algorithm = "R U' z2 L y' B";
    expect(invertAlgorithm(algorithm)).toBe("B' y L' z2 U R'");
    expect(
      viewStickers(makeCube(`${algorithm} ${invertAlgorithm(algorithm)}`))
    ).toEqual(solved);
  });

  it("only has half turns of the whole Skewb", () => {
    expect(isMove("R2")).toBe(false);
    expect(isMove("F")).toBe(false);
    expect(isMove("u")).toBe(false);
    const quarter = parseMove("z");
    expect(splitHalfTurn(parseMove("z2"), quarter)).toEqual([quarter, quarter]);
    expect(splitHalfTurn(parseMove("z2"), parseMove("x"))).toBeNull();
    expect(splitHalfTurn(parseMove("R"), parseMove("R"))).toBeNull();
  });
});

describe("the algorithms for a Skewb", () => {
  it("puts one corner in without touching the other white ones", () => {
    for (const algorithm of Object.values(PUT)) {
      const moved = listMoved(algorithm);
      expect(moved).toContain("DRF");
      for (const name of ["D", "DLF", "DRB", "DLB"]) {
        expect(moved).not.toContain(name);
      }
    }
  });

  it("only twists two corners, and moves centres", () => {
    const moved = listMoved(`${TURN_CORNERS} z2`);
    expect(moved.filter((name) => name.length === 3)).toEqual(["DRF", "ULF"]);
    expect(moved).not.toContain("B");
  });

  it("only moves three centres: top, front and bottom", () => {
    expect(listMoved(`${MOVE_CENTRES} z2`)).toEqual(["D", "F", "U"]);
    expect(turnSkewb(solved, `${MOVE_CENTRES} z2`)).toMatchObject({
      U: { U: "F" },
      F: { F: "D" },
      D: { D: "U" },
    });
  });
});

describe("stages of a Skewb", () => {
  it.each(SKEWB_STAGES.map((stage, index) => [stage.id, index]))(
    "%s keeps the earlier ones with its mixers",
    (id, index) => {
      for (const mixer of getStage(id).mixers) {
        const view = turnSkewb(solved, mixer);
        SKEWB_STAGES.slice(0, index).forEach((stage) =>
          expect(isReachedInView(stage, view)).toBe(true)
        );
      }
    }
  );

  it.each(FAST_SKEWB_STAGES.slice(2).map(({ id }, index) => [id, index + 2]))(
    "%s keeps the earlier ones of the faster way, and how it is held",
    (id, index) => {
      for (const mixer of getStage(id).mixers) {
        const view = turnSkewb(solved, mixer);
        FAST_SKEWB_STAGES.slice(0, index).forEach((stage) =>
          expect(isReachedInView(stage, view)).toBe(true)
        );
        expect(view.DLF).toEqual({ D: "D", L: "L", F: "F" });
      }
    }
  );

  it("does not matter how the Skewb is held", () => {
    for (const hold of SKEWB_HOLDS) {
      const held = turnSkewb(solved, hold);
      expect(countStagesInView(held, SKEWB_STAGES)).toBe(5);
      expect(countStagesInView(held, FAST_SKEWB_STAGES)).toBe(4);
    }
  });
});

describe("the solver for a Skewb", () => {
  it("solves every one", () => {
    for (const scramble of SCRAMBLES) {
      const skewb = makeCube(scramble);
      const moves = solveSkewb(skewb)
        .map((part) => part.moves)
        .join(" ");
      expect(isSolvedHoweverHeld(makeCube(`${scramble} ${moves}`))).toBe(true);
    }
  });

  it("needs few parts for each stage", () => {
    const most = {};
    for (const scramble of SCRAMBLES) {
      const counts = {};
      for (const { stage } of solveSkewb(makeCube(scramble))) {
        counts[stage] = (counts[stage] ?? 0) + 1;
      }
      Object.entries(counts).forEach(([stage, count]) => {
        most[stage] = Math.max(most[stage] ?? 0, count);
      });
    }
    expect(most.skewbStart).toBe(1);
    expect(most.skewbLayer).toBeLessThanOrEqual(8);
    expect(most.skewbCorners).toBeLessThanOrEqual(2);
    expect(most.skewbTop).toBe(1);
    expect(most.skewbSides).toBeLessThanOrEqual(2);
  });

  it("needs one part for the yellow corners the faster way, and two at most for the centres", () => {
    const countTurns = (parts) =>
      parts
        .flatMap(({ moves }) => moves.split(" "))
        .filter((move) => /^[ULRB]/.test(move)).length;
    let [numFast, numSlow] = [0, 0];
    for (const scramble of SCRAMBLES) {
      const skewb = makeCube(scramble);
      const parts = solveSkewbFast(skewb);
      const moves = parts.map((part) => part.moves).join(" ");
      expect(isSolvedHoweverHeld(makeCube(`${scramble} ${moves}`))).toBe(true);
      const count = (id) => parts.filter(({ stage }) => stage === id).length;
      expect(count("skewbTwist")).toBeLessThanOrEqual(1);
      expect(count("skewbFive")).toBeLessThanOrEqual(2);
      numFast += countTurns(parts);
      numSlow += countTurns(solveSkewb(skewb));
    }
    expect(numFast / SCRAMBLES.length).toBeLessThan(35);
    expect(numSlow - numFast).toBeGreaterThan(6 * SCRAMBLES.length);
  });

  it("stops after a stage", () => {
    const parts = solveSkewb(makeCube(SCRAMBLES[0]), "skewbLayer");
    expect(new Set(parts.map(({ stage }) => stage))).toEqual(
      new Set(["skewbStart", "skewbLayer"])
    );
  });
});
