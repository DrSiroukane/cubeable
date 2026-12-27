import { describe, expect, it } from "vitest";
import {
  SOLVED_STATE,
  canSlash,
  followPlan,
  formatMove,
  getKeyOfMove,
  getSolvedSquare1,
  invertAlgorithm,
  isSolvedHoweverHeld,
  isSquare1,
  joinMoves,
  makeCube,
  makePieces,
  makeScramble,
  parseMove,
  readState,
  resolveTurn,
  splitHalfTurn,
  turnState,
} from "./square1Moves.js";

const write = (moves) => moves.map(formatMove).join(" ");

// Where a point goes that belongs to a solved piece.
const movePoint = ({ accTransform3 }, point) =>
  [0, 1, 2].map((column) =>
    accTransform3
      .toArray()
      .reduce((sum, row, index) => sum + row[column] * point[index], 0)
  );

const NORMALS = {
  U: [0, 1, 0],
  D: [0, -1, 0],
  L: [-1, 0, 0],
  R: [1, 0, 0],
  F: [0, 0, 1],
  B: [0, 0, -1],
};

const getMiddle = (name) =>
  [0, 1, 2].map((axis) =>
    [...name].reduce((sum, letter) => sum + NORMALS[letter][axis], 0)
  );

describe("moves of a Square-1", () => {
  it("has eight corners, eight edges and two halves in the middle", () => {
    const pieces = getSolvedSquare1();
    expect(isSquare1(pieces)).toBe(true);
    expect(new Set(pieces.map(({ id }) => id)).size).toBe(18);
    expect(readState(pieces)).toEqual(SOLVED_STATE);
    expect(isSolvedHoweverHeld(pieces)).toBe(true);
  });

  it("turns each layer clockwise for who looks at it", () => {
    const find = (moves, name) =>
      movePoint(
        makeCube(moves).find((piece) => piece.name === name),
        getMiddle(name)
      );
    const expectAt = (point, place) =>
      getMiddle(place).forEach((value, axis) =>
        expect(point[axis]).toBeCloseTo(value)
      );
    expectAt(find("(3,0)", "UF"), "UL");
    expectAt(find("(-3,0)", "URF"), "URB");
    expectAt(find("(0,3)", "DF"), "DR");
    expectAt(find("(0,-3)", "DRF"), "DLF");
    // The left half never moves.
    expectAt(find("/ (3,0) /", "LFB"), "LFB");
  });

  it("turns the right half over with /", () => {
    const pieces = makeCube("/");
    const up = pieces.filter(({ layer }) => layer === "U");
    expect(up.map(({ name }) => name).sort()).toEqual(
      ["DF", "DR", "DRB", "DRF", "UB", "UL", "ULB", "ULF"].sort()
    );
    for (const piece of pieces) {
      if (piece.layer === "M") continue;
      // The outer side is still on the outside, above or below.
      const [, height] = movePoint(piece, getMiddle(piece.name));
      expect(Math.sign(height)).toBe(piece.layer === "U" ? 1 : -1);
    }
    expect(isSolvedHoweverHeld(makeCube("/ /"))).toBe(true);
  });

  it("does not let a corner be cut", () => {
    expect(canSlash(turnState(SOLVED_STATE, "(2,0)"))).toBe(false);
    expect(() => makeCube("(2,0) /")).toThrow();
    expect(() => makeCube("(0,-1) /")).not.toThrow();
    expect(() => parseMove("(0,0)")).toThrow();
    expect(() => parseMove("R")).toThrow();
  });

  it("goes back with the opposite moves", () => {
    for (let count = 0; count < 30; count++) {
      const scramble = write(makeScramble());
      const back = invertAlgorithm(scramble);
      expect(isSolvedHoweverHeld(makeCube(scramble))).toBe(false);
      expect(isSolvedHoweverHeld(makeCube(`${scramble} ${back}`))).toBe(true);
    }
  });

  it("makes the same moves on the pieces and on the letters", () => {
    const scramble = write(makeScramble());
    const state = turnState(SOLVED_STATE, scramble);
    expect(readState(makeCube(scramble))).toEqual(state);
    expect(readState(makePieces(state))).toEqual(state);
  });
});

describe("turns of the user", () => {
  it("go to the next place where / goes", () => {
    const solved = getSolvedSquare1();
    expect(resolveTurn("U", solved)).toBe("(1,0)");
    expect(resolveTurn("U'", solved)).toBe("(-2,0)");
    expect(resolveTurn("U", makeCube("(1,0)"))).toBe("(2,0)");
    expect(resolveTurn("D", solved)).toBe("(0,2)");
    expect(resolveTurn("D'", solved)).toBe("(0,-1)");
    expect(resolveTurn("/", solved)).toBe("/");
    expect(resolveTurn("R'", solved)).toBe("/");
    expect(resolveTurn("/", makeCube("(2,0)"))).toBeNull();
  });

  it("can always be followed by /", () => {
    let pieces = makeCube(write(makeScramble()));
    for (const turn of ["U", "/", "D'", "/", "U'", "D", "/", "D", "U", "/"]) {
      const move = parseMove(resolveTurn(turn, pieces));
      pieces = move.makeMove(pieces);
      expect(canSlash(readState(pieces))).toBe(true);
    }
  });

  it("go as far as the solution says", () => {
    const solved = getSolvedSquare1();
    const planned = parseMove("(3,-4)");
    const first = parseMove(resolveTurn("U", solved, planned));
    expect(first.id).toBe("(3,0)");
    expect(splitHalfTurn(planned, first).map(formatMove)).toEqual([
      "(3,0)",
      "(0,-4)",
    ]);
    // The other way, it is a turn of its own.
    const other = parseMove(resolveTurn("U'", solved, planned));
    expect(splitHalfTurn(planned, other)).toBeNull();
    expect(splitHalfTurn(planned, parseMove("/"))).toBeNull();
  });

  it("have a key", () => {
    expect(
      ["(3,-3)", "(-1,0)", "(0,-2)", "(0,6)", "/"].map(getKeyOfMove)
    ).toEqual(["U", "U'", "D'", "D", "/"]);
  });

  it("are joined", () => {
    expect(joinMoves(["(1,0)", "(2,0)", "(0,-3)", "/"])).toEqual([
      "(3,-3)",
      "/",
    ]);
    expect(joinMoves(["(1,0)", "/", "/", "(-1,0)"])).toEqual([]);
    expect(joinMoves(["(4,0)", "(3,0)"])).toEqual(["(-5,0)"]);
  });
});

describe("the next move of a plan", () => {
  const plan = { start: 1, moves: "/ (3,-3) /" };
  const follow = (made) => {
    const { notation, isBack } = followPlan(plan, ["(1,0)", ...made]);
    return isBack ? `back ${notation}` : notation;
  };

  it("goes on, also in the middle of a move", () => {
    expect(follow([])).toBe("/");
    expect(follow(["/"])).toBe("(3,-3)");
    expect(follow(["/", "(1,0)"])).toBe("(2,-3)");
    expect(follow(["/", "(3,0)", "(0,-3)"])).toBe("/");
    expect(follow(["/", "(4,0)"])).toBe("(-1,-3)");
    expect(follow(["/", "(3,-3)", "/"])).toBeUndefined();
  });

  it("takes back what was wrong", () => {
    expect(follow(["(1,0)"])).toBe("back (-1,0)");
    expect(follow(["/", "(1,0)", "/"])).toBe("back /");
  });
});
