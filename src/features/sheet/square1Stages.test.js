import { describe, expect, it } from "vitest";
import { drawTurn } from "../../puzzles/square1/drawSquare1";
import {
  SOLVED_STATE,
  canSlash,
  getCodeOfName,
  makeCube,
  readState,
  turnState,
  viewState,
} from "../../puzzles/square1/square1Moves";
import { SQUARE1_STAGES, getShape } from "../../puzzles/square1/square1Stages";
import { SQUARE1_SHEET_STAGES } from "./square1Stages";

const read = (setup) => readState(makeCube(setup));

const isReached = (stageId, state) =>
  SQUARE1_STAGES.find(({ id }) => id === stageId).isReached(viewState(state));

const CASES = SQUARE1_SHEET_STAGES.flatMap(({ id, cases }) =>
  cases.map((one) => ({ ...one, stageId: id, name: `${id}/${one.id}` }))
);
const findCase = (name) => CASES.find((one) => one.name === name);
const RIGHT = [0, 6];
const LEFT = [6, 12];

describe("the sheet of the Square-1", () => {
  it("has the stages of the lessons, with how they end", () => {
    expect(SQUARE1_SHEET_STAGES.map(({ id }) => id)).toEqual(
      SQUARE1_STAGES.map(({ id }) => id)
    );
    for (const { id, goal } of SQUARE1_SHEET_STAGES) {
      expect([id, isReached(id, read(goal.setup))]).toEqual([id, true]);
    }
  });

  // These are only a part of the way to the star.
  const ON_THE_WAY = ["sq1Star/below", "sq1Star/longer"];

  it("solves what each picture shows, with its moves", () => {
    for (const { name, stageId, setup, moves } of CASES) {
      const state = read(setup);
      // The words say that the cut has to be free.
      if (moves.startsWith("/"))
        expect([name, canSlash(state)]).toEqual([name, true]);
      expect([name, isReached(stageId, state)]).toEqual([name, false]);
      expect([name, isReached(stageId, turnState(state, moves))]).toEqual([
        name,
        !ON_THE_WAY.includes(name),
      ]);
    }
  });

  it("shows the star as the words say", () => {
    const hasThree = ({ setup }, layer, [from, to]) =>
      getShape(read(setup)[layer].slice(from, to)) === "CCCCCC";
    const [below, longer, last] = SQUARE1_SHEET_STAGES[0].cases;
    expect(hasThree(below, "bottom", RIGHT)).toBe(true);
    expect(hasThree(below, "top", LEFT)).toBe(false);
    const after = turnState(read(below.setup), below.moves);
    expect(getShape(after.top.slice(...LEFT))).toBe("CCCCCC");
    expect(hasThree(longer, "top", LEFT)).toBe(true);
    expect(hasThree(longer, "bottom", RIGHT)).toBe(false);
    expect(hasThree(last, "top", LEFT)).toBe(true);
    expect(hasThree(last, "bottom", RIGHT)).toBe(true);
    // The three that are in the picture with a rim are those.
    const codes = last.lit.map(getCodeOfName);
    expect(new Set(read(last.setup).bottom.slice(...RIGHT))).toEqual(
      new Set(codes)
    );
  });

  it("counts the edges between the two corners below", () => {
    SQUARE1_SHEET_STAGES[1].cases.forEach(({ setup }, count) => {
      const shape = getShape(read(setup).bottom);
      const gaps = `${shape}${shape}`.match(/CC(e*)(?=CC)/g) ?? [];
      const sizes = gaps.map((gap) => gap.length - 2);
      expect([count, Math.min(...sizes)]).toEqual([count, count]);
    });
  });

  it("lights up the pieces that change places, and no others", () => {
    const getLit = (name) => findCase(name).lit.toSorted();
    expect(getLit("sq1Corners/two")).toHaveLength(4);
    expect(getLit("sq1Corners/one")).toHaveLength(2);
    expect(getLit("sq1Corners/four")).toHaveLength(8);
    expect(getLit("sq1Edges/two")).toHaveLength(4);
    expect(getLit("sq1Edges/one")).toEqual(["DF", "UR"]);
    expect(getLit("sq1Places/top")).toEqual(["ULF", "URF"]);
    expect(getLit("sq1Places/bottom")).toEqual(["DLF", "DRF"]);
    expect(getLit("sq1Sides/both")).toEqual(["DF", "DR", "UF", "UR"]);
    expect(getLit("sq1Sides/last")).toEqual(["UF", "UR"]);
  });

  it("only has the middle layer wrong at the end", () => {
    const { setup } = findCase("sq1Middle/turned");
    expect(read(setup)).toEqual({ ...SOLVED_STATE, isFlipped: true });
  });
});

describe("the arrow of a turn", () => {
  it("goes clockwise in both pictures, a quarter of the way", () => {
    for (const layer of ["U", "D"]) {
      const [from, to] = drawTurn(layer)
        .match(/^M(\S+) A\S+ 0 0 1 (\S+)/)
        .slice(1)
        .map((point) => point.split(",").map(Number));
      const angles = [from, to].map(([x, y]) => Math.atan2(y, x));
      const turned = ((angles[1] - angles[0]) * 180) / Math.PI;
      expect((turned + 360) % 360).toBeCloseTo(90, 0);
    }
  });
});
