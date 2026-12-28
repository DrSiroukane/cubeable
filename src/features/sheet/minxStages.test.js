import { describe, expect, it } from "vitest";
import {
  makeCube,
  sortSides,
  viewMinx,
} from "../../puzzles/megaminx/minxMoves";
import {
  FAST_MEGAMINX_STAGES,
  MEGAMINX_STAGES,
} from "../../puzzles/megaminx/minxStages";
import { FAST_MINX_SHEET_STAGES, MINX_SHEET_STAGES } from "./minxStages";

const ALL_STAGES = [...MEGAMINX_STAGES, ...FAST_MEGAMINX_STAGES];
const getStage = (id) => ALL_STAGES.find((stage) => stage.id === id);

// The page about pairs has those of three stages.
const STAGES_OF_PAIRS = { side: "minxSidePairs", uppe: "minxUpperPairs" };
const findStage = ({ id, stageId }) =>
  getStage(
    (stageId === "minxPairs" && STAGES_OF_PAIRS[id.slice(0, 4)]) || stageId
  );

const SHEETS = [MINX_SHEET_STAGES, FAST_MINX_SHEET_STAGES];
const CASES = SHEETS.flatMap((stages) =>
  stages.flatMap(({ id, moves, cases }) =>
    cases.map((one) => ({
      moves,
      ...one,
      stageId: id,
      name: `${id}/${one.id}`,
    }))
  )
);

const getFaces = (name, piece) => {
  const { setup } = CASES.find((one) => one.name === name);
  return viewMinx(makeCube(setup))[piece];
};
const getPlace = (faces) => sortSides(Object.values(faces));

describe("the sheets of the Megaminx", () => {
  it("have all the stages for beginners, with how they end", () => {
    expect(MINX_SHEET_STAGES.map(({ id }) => id)).toEqual(
      MEGAMINX_STAGES.map(({ id }) => id)
    );
    for (const { id, goal } of SHEETS.flat()) {
      const view = viewMinx(makeCube(goal.setup));
      expect([id, getStage(id).isReached(view)]).toEqual([id, true]);
    }
  });

  it("solve what each picture shows, and nothing is solved before", () => {
    for (const one of CASES) {
      const { name, stageId, setup, moves, times = 1 } = one;
      const { isReached } = findStage(one);
      const all = `${setup} ${Array(times).fill(moves).join(" ")}`;
      expect([name, isReached(viewMinx(makeCube(setup)))]).toEqual([
        name,
        false,
      ]);
      // The second corner is still twisted.
      const isDone = stageId !== "minxTwist";
      expect([name, isReached(viewMinx(makeCube(all)))]).toEqual([
        name,
        isDone,
      ]);
    }
  });

  it("show the pieces that they are about", () => {
    for (const { name, setup, shown } of CASES) {
      const view = viewMinx(makeCube(setup));
      const pieces = new Set(shown.map((entry) => entry.split(":")[0]));
      const wrong = [...pieces].filter((piece) =>
        Object.entries(view[piece]).some(([letter, side]) => letter !== side)
      );
      expect([name, wrong.length > 0]).toEqual([name, true]);
    }
  });

  it("say where the colours are", () => {
    // White, on the corner above its gap.
    expect(getFaces("minxCorners/right", "DHJ").D).toBe("H");
    expect(getFaces("minxCorners/left", "DHJ").D).toBe("J");
    expect(getFaces("minxCorners/front", "DHJ").D).toBe("F");
    // The colour of the lower side.
    expect(getFaces("minxUpper/right", "RFH").H).toBe("R");
    expect(getFaces("minxUpper/front", "RFH").H).toBe("F");
    expect(getFaces("minxUpper/top", "RFH").H).toBe("U");
    expect(getFaces("minxSides/right", "FHJ").F).toBe("F");
    expect(getFaces("minxSides/front", "FHJ").F).toBe("R");
    expect(getFaces("minxSides/edgeFront", "FH").F).toBe("F");
    expect(getFaces("minxSides/edgeTop", "FH").F).toBe("U");
    expect(getPlace(getFaces("minxRing/front", "RF"))).toBe(sortSides("UF"));
    expect(getPlace(getFaces("minxRing/top", "RF"))).toBe(sortSides("UR"));
    expect(getFaces("minxTwist/right", "URF").U).toBe("R");
    expect(getFaces("minxTwist/front", "URF").U).toBe("F");
  });

  it("twist a corner until grey is on top", () => {
    for (const id of ["right", "front"]) {
      const { setup, moves, times } = CASES.find(
        ({ name }) => name === `minxTwist/${id}`
      );
      const view = viewMinx(
        makeCube(`${setup} ${Array(times).fill(moves).join(" ")}`)
      );
      expect(view.URF).toEqual({ U: "U", R: "R", F: "F" });
    }
  });
});
