import { describe, expect, it } from "vitest";
import { invertAlgorithm, makeCube } from "../logic/moves3x3.js";
import { LAST_EDGES, LAST_PIECES } from "./algorithms.js";
import { ALL_PAIRS } from "./fullPairs.js";
import {
  findHandOptions,
  solveOneHanded,
  solveOneHandedFully,
} from "./handSolver.js";
import {
  HAND_EDGES,
  HAND_EDGE_PARTS,
  HAND_LAST,
  HAND_TOP,
  HAND_TOP_PACKS,
} from "./oneHand.js";
import { HOLDS, TOP_TURNS, join } from "./solverTools.js";
import { getStage, isReachedInView, viewStickers } from "./stages.js";
import { turnStickers } from "./stickerMoves.js";
import { WHOLE_TOP } from "./wholeTop.js";

const SOLVED = viewStickers(makeCube(""));

const isDone = (stageId, setup, ...parts) =>
  isReachedInView(
    getStage(stageId),
    viewStickers(makeCube(join(setup, ...parts)))
  );

const getMoves = (parts) => parts.map(({ moves }) => moves).join(" ");

// Whether this algorithm also solves the case of the other one, from some side.
const solvesSame = (stageId, algorithm, other) =>
  HOLDS.some((hold) =>
    TOP_TURNS.some((turn) =>
      TOP_TURNS.some((end) =>
        isDone(stageId, invertAlgorithm(other), hold, turn, algorithm, end)
      )
    )
  );

const ALL = { ...HAND_EDGES, ...HAND_TOP, ...HAND_LAST };

describe("the algorithms for one hand", () => {
  it.each(Object.entries(ALL))("%s needs no M, L or B: %s", (_, algorithm) => {
    expect(algorithm).not.toMatch(/[MESLBlb]/);
    // The cube is held at the end as at the beginning.
    expect(turnStickers(SOLVED, algorithm).U).toEqual(SOLVED.U);
    expect(turnStickers(SOLVED, algorithm).F).toEqual(SOLVED.F);
  });

  it.each(Object.entries(HAND_EDGES))(
    "%s is the edge case of Level 2",
    (name, moves) => {
      expect(moves).toMatch(/^[RU'2 ]+$/);
      expect(HAND_EDGE_PARTS[name].join(" ")).toBe(moves);
      expect(
        isDone("lastEdges", invertAlgorithm(LAST_EDGES[name]), moves)
      ).toBe(true);
    }
  );

  it.each(Object.entries(HAND_TOP))(
    "%s is the case of Level 4",
    (name, moves) => {
      expect(solvesSame("wholeTop", moves, WHOLE_TOP[name])).toBe(true);
    }
  );

  it.each(Object.entries(HAND_LAST))(
    "%s is the case of Level 3",
    (name, moves) => {
      expect(solvesSame("lastPieces", moves, LAST_PIECES[name])).toBe(true);
    }
  );

  it("are for all the cases that have M, L or B", () => {
    const hasHardTurn = ([, moves]) => /[MESLBlb]/.test(moves);
    const getNames = (cases) =>
      Object.entries(cases)
        .filter(hasHardTurn)
        .map(([name]) => name)
        .sort();
    expect(getNames(WHOLE_TOP)).toEqual(Object.keys(HAND_TOP).sort());
    expect(getNames(LAST_PIECES)).toEqual(Object.keys(HAND_LAST).sort());
    expect(getNames(LAST_EDGES)).toEqual(Object.keys(HAND_EDGES).sort());
  });

  it("are the same as with M, written with two turns", () => {
    for (const name of Object.keys(HAND_TOP_PACKS.handMiddle)) {
      expect(turnStickers(SOLVED, HAND_TOP[name])).toEqual(
        turnStickers(SOLVED, WHOLE_TOP[name])
      );
    }
    expect(turnStickers(SOLVED, "r' R")).toEqual(turnStickers(SOLVED, "M"));
    expect(turnStickers(SOLVED, "r R'")).toEqual(turnStickers(SOLVED, "M'"));
    expect(turnStickers(SOLVED, "r2 R2")).toEqual(turnStickers(SOLVED, "M2"));
  });
});

describe("pairs with one hand", () => {
  const CASES = Object.entries(ALL_PAIRS).flatMap(([name, moves]) =>
    HOLDS.map((hold) => [name, hold, join(invertAlgorithm(moves), hold)])
  );

  it.each(CASES)("%s from hold %s only takes R and U", (name, _hold, setup) => {
    const parts = solveOneHanded(makeCube(setup), "handPairs");
    expect(getMoves(parts)).toMatch(/^[RUy'2 ]+$/);
    // Bring it, and put it in. A flipped edge has to come out before.
    const isFlipped = name.endsWith("Flipped");
    expect(parts.length).toBeLessThanOrEqual(isFlipped ? 3 : 2);
    expect(parts[0].note.id === "takeOutPair").toBe(isFlipped);
    expect(isDone("pairs", setup, getMoves(parts))).toBe(true);
  });

  // The rule of the lesson: the colour on the side of the edge belongs on the right.
  it("only work from one side, which the edge on top tells", () => {
    let count = 0;
    for (const [name, , setup] of CASES) {
      const view = viewStickers(makeCube(setup));
      const options = findHandOptions(view);
      if (/(Edge|Both)(Solved|Flipped)$/.test(name)) {
        // In its place, but not on top: both sides are fine, or none if it is flipped.
        expect(options).toHaveLength(name.endsWith("Solved") ? 2 : 0);
        continue;
      }
      count++;
      expect(options).toHaveLength(1);
      const [{ edge, right }] = options;
      const faces = view[edge];
      expect(Object.values(faces)).toContain("U");
      expect(faces[right]).not.toBe("U");
    }
    expect(count).toBe(30 * HOLDS.length);
  });
});

describe("the help for one hand", () => {
  const FACES = "URFLDB";
  const makeSetups = (number, length) => {
    let seed = 11;
    const pick = (list) => {
      seed = (seed * 48271) % 2147483647;
      return list[seed % list.length];
    };
    return Array.from({ length: number }, () =>
      Array.from({ length }, () => pick(FACES) + pick(["", "'", "2"])).join(" ")
    );
  };

  it.each([
    ["Level 2", solveOneHanded],
    ["Level 4", solveOneHandedFully],
  ])("solves whole cubes with what %s teaches", (_, solve) => {
    for (const setup of makeSetups(40, 22)) {
      const parts = solve(makeCube(setup));
      expect(isDone("lastEdges", setup, getMoves(parts))).toBe(true);
      const afterCross = parts.filter(({ stage }) => stage !== "cross");
      expect(getMoves(afterCross)).not.toMatch(/[MESLBlb]/);
    }
  });
});
