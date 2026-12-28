import { describe, expect, it } from "vitest";
import {
  MINX_CENTRES,
  MINX_CORNERS,
  MINX_EDGES,
  MINX_HOLDS,
  TURN_TO_MIX,
  formatMove,
  getSolvedMinx,
  invertAlgorithm,
  isMinx,
  isSolvedHoweverHeld,
  makeCube,
  makeScramble,
  mergeTurns,
  nameAfterMinxCentres,
  parseMove,
  sortSides,
  viewMinx,
} from "./minxMoves.js";
import { solveMegaminx, solveMegaminxFast } from "./minxSolver.js";
import {
  FAST_MEGAMINX_STAGES,
  GREY_FACE,
  LAST_MINX_CORNERS,
  LAST_MINX_EDGES,
  MEGAMINX_STAGES,
} from "./minxStages.js";
import { NEIGHBOURS, OPPOSITE_SIDES } from "./minxTurns.js";

const scramble = () => makeScramble().map(formatMove).join(" ");

const join = (parts) => parts.map(({ moves }) => moves).join(" ");

const getPlace = (view, name) => sortSides(Object.values(view[name]));

describe("moves of a Megaminx", () => {
  it("has 12 centres, 30 edges and 20 corners", () => {
    expect(MINX_CENTRES).toHaveLength(12);
    expect(MINX_EDGES).toHaveLength(30);
    expect(MINX_CORNERS).toHaveLength(20);
    expect(getSolvedMinx()).toHaveLength(62);
    expect(isMinx(getSolvedMinx())).toBe(true);
    expect(isSolvedHoweverHeld(getSolvedMinx())).toBe(true);
  });

  it("has five sides around each one, and the opposite one far away", () => {
    for (const [side, around] of Object.entries(NEIGHBOURS)) {
      expect(new Set(around).size).toBe(5);
      expect(around).not.toContain(OPPOSITE_SIDES[side]);
      for (const other of around) expect(NEIGHBOURS[other]).toContain(side);
    }
  });

  it("turns clockwise for who looks at the side", () => {
    // The letters R, F, C and H are colours: C is at the back on the right, and H below.
    expect(getPlace(viewMinx(makeCube("U")), "UF")).toBe(sortSides("UL"));
    expect(getPlace(viewMinx(makeCube("F")), "UF")).toBe(sortSides("RF"));
    expect(getPlace(viewMinx(makeCube("R")), "RF")).toBe(sortSides("UR"));
    expect(getPlace(viewMinx(makeCube("DR")), "FH")).toBe(sortSides("RH"));
  });

  it("is back after five turns, and not after four", () => {
    for (const move of ["U", "F", "R", "L", "BR", "BL", "DR", "DL", "D", "y"]) {
      const repeat = (count) => Array(count).fill(move).join(" ");
      expect(isSolvedHoweverHeld(makeCube(repeat(5)))).toBe(true);
      const view = viewMinx(makeCube(repeat(4)));
      expect(view).toEqual(viewMinx(makeCube(`${move}'`)));
    }
  });

  it("knows two turns in both directions", () => {
    expect(viewMinx(makeCube("R2"))).toEqual(viewMinx(makeCube("R R")));
    expect(viewMinx(makeCube("R2'"))).toEqual(viewMinx(makeCube("R' R'")));
    expect(viewMinx(makeCube("R2"))).not.toEqual(viewMinx(makeCube("R2'")));
    expect(mergeTurns("F F2 U U'")).toBe("F2'");
    expect(() => parseMove("R3")).toThrow();
    expect(() => parseMove("M")).toThrow();
  });

  it("has moves of a scramble for everything but one side", () => {
    // R++ is like turning all of it two fifths, and the left side back.
    expect(viewMinx(makeCube("D++ y2")).DHJ).toEqual(
      viewMinx(makeCube("")).DHJ
    );
    expect(isSolvedHoweverHeld(makeCube("R++ R--"))).toBe(true);
    expect(isSolvedHoweverHeld(makeCube("D++ D++ D++ D++ D++"))).toBe(true);
    expect(isSolvedHoweverHeld(makeCube("R++"))).toBe(false);
    const { UF, UL } = viewMinx(makeCube("D++"));
    expect([UF, UL].map(({ U }) => U)).toEqual(["U", "U"]);
  });

  it("goes back with the opposite moves", () => {
    for (let count = 0; count < 20; count++) {
      const moves = scramble();
      expect(isSolvedHoweverHeld(makeCube(moves))).toBe(false);
      const back = `${moves} ${invertAlgorithm(moves)}`;
      expect(isSolvedHoweverHeld(makeCube(back))).toBe(true);
    }
  });

  it("can be held in 60 ways, and for a scramble like at competitions", () => {
    expect(new Set(MINX_HOLDS).size).toBe(60);
    for (const hold of MINX_HOLDS) {
      expect(isSolvedHoweverHeld(makeCube(hold))).toBe(true);
    }
    const { D, B } = viewMinx(makeCube(TURN_TO_MIX));
    expect([D.D, B.B]).toEqual(["U", "F"]);
  });
});

describe("a scramble of a Megaminx", () => {
  it("has seven lines of R and D, each with U at its end", () => {
    const moves = makeScramble().map(formatMove);
    expect(moves).toHaveLength(77);
    moves.forEach((move, index) => {
      const place = index % 11;
      if (place === 10) {
        const last = moves[index - 1];
        expect(move).toBe(last === "D++" ? "U" : "U'");
      } else {
        expect(move).toMatch(place % 2 ? /^D(\+\+|--)$/ : /^R(\+\+|--)$/);
      }
    });
  });
});

const WAYS = [
  ["for beginners", solveMegaminx, MEGAMINX_STAGES, 420],
  ["the faster one", solveMegaminxFast, FAST_MEGAMINX_STAGES, 270],
];

describe.each(WAYS)("the way %s", (_name, solve, stages, maxMoves) => {
  it("solves every Megaminx, stage after stage", () => {
    const ids = stages.map(({ id }) => id);
    for (let count = 0; count < 12; count++) {
      const moves = scramble();
      const parts = solve(makeCube(moves));
      const end = makeCube(`${moves} ${join(parts)}`);
      expect(isSolvedHoweverHeld(end), moves).toBe(true);
      const order = parts.map(({ stage }) => ids.indexOf(stage));
      expect(order).toEqual([...order].sort((one, other) => one - other));
      const turns = join(parts)
        .split(" ")
        .filter((move) => !/^[xyz]/.test(move));
      expect(turns.length).toBeLessThan(maxMoves);
    }
  }, 60_000);

  it("has nothing to do on a solved one, however it is held", () => {
    for (const hold of ["", "y2", "x", "z2 y"]) {
      const turns = join(solve(makeCube(hold)))
        .split(" ")
        .filter((move) => move && !/^[xyz]/.test(move));
      expect(turns).toEqual([]);
    }
  });

  it("stops after a stage", () => {
    const moves = scramble();
    const [first, second] = stages;
    const parts = solve(makeCube(moves), first.id);
    expect(parts.every(({ stage }) => stage === first.id)).toBe(true);
    const view = nameAfterMinxCentres(
      viewMinx(makeCube(`${moves} ${join(parts)}`))
    );
    expect(first.isReached(view)).toBe(true);
    expect(second.isReached(view)).toBe(false);
  });
});

describe("the algorithms of the last layer", () => {
  it("only change what their stage is about", () => {
    const ALL = { ...GREY_FACE, ...LAST_MINX_CORNERS, ...LAST_MINX_EDGES };
    for (const [name, algorithm] of Object.entries(ALL)) {
      const view = viewMinx(makeCube(algorithm));
      const isStillThere = (piece) =>
        Object.entries(view[piece]).every(([letter, side]) => letter === side);
      const moved = Object.keys(view).filter((piece) => !isStillThere(piece));
      expect([name, moved.every((piece) => piece.includes("U"))]).toEqual([
        name,
        true,
      ]);
      // The grey star stays from the first of them on.
      for (const edge of MINX_EDGES.filter((one) => one.includes("U"))) {
        expect([name, edge, view[edge].U]).toEqual([name, edge, "U"]);
      }
    }
  });

  it("all start with another case", () => {
    const seen = Object.values(GREY_FACE).flatMap((algorithm) => {
      const cases = ["", "y", "y2", "y2'", "y'"].map((hold) => {
        const view = viewMinx(
          makeCube(`${invertAlgorithm(algorithm)} ${hold}`)
        );
        return MINX_CORNERS.filter((name) => name.includes("U"))
          .map((name) => `${getPlace(view, name)}:${view[name].U}`)
          .sort()
          .join();
      });
      return [cases.sort()[0]];
    });
    expect(new Set(seen).size).toBe(16);
  });
});
