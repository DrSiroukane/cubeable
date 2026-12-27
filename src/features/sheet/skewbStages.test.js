import { describe, expect, it } from "vitest";
import { viewStickers } from "../../solvers/stages";
import { drawSkewb } from "../../puzzles/skewb/drawSkewb";
import {
  getPlaceOnSkewbSide,
  getSideOfSkewbSpot,
} from "../../puzzles/skewb/skewbFacelets";
import { makeCube, nameAfterCorner } from "../../puzzles/skewb/skewbMoves";
import {
  ALL_SKEWB_STICKERS,
  SKEWB_STAGES,
} from "../../puzzles/skewb/skewbStages";
import { SKEWB_SHEET_STAGES } from "./skewbStages";

// However it is held, the first white corner is right on this sheet.
const isReached = (stageId, algorithm) => {
  const view = viewStickers(makeCube(algorithm));
  return SKEWB_STAGES.find(({ id }) => id === stageId).isReached(
    nameAfterCorner(view, "DLB")
  );
};

const CASES = SKEWB_SHEET_STAGES.flatMap(({ id, moves, cases }) =>
  cases.map((one) => ({ moves, ...one, stageId: id, name: `${id}/${one.id}` }))
);
const findCase = (name) => CASES.find((one) => one.name === name);

describe("the sheet of the Skewb", () => {
  it("has the stages of the lessons, with how they end", () => {
    expect(SKEWB_SHEET_STAGES.map(({ id }) => id)).toEqual(
      SKEWB_STAGES.map(({ id }) => id)
    );
    for (const { id, goal } of SKEWB_SHEET_STAGES) {
      expect([id, isReached(id, goal.setup)]).toEqual([id, true]);
    }
  });

  // Which moves come after those of the picture, as the words below it say.
  const MORE = {
    "skewbCorners/four": (moves) => `z ${moves}`,
    "skewbSides/none": (moves) => `x2 ${moves}`,
  };

  it("solves what each picture shows, with the moves of its stage", () => {
    for (const { name, stageId, setup, moves } of CASES) {
      const once = `${setup} ${moves}`;
      expect([name, isReached(stageId, once)]).toEqual([name, !MORE[name]]);
      if (MORE[name]) {
        const twice = `${once} ${MORE[name](moves)}`;
        expect([name, isReached(stageId, twice)]).toEqual([name, true]);
      }
    }
  });
});

describe("the drawn Skewb", () => {
  // Where a colour can be seen: the side, and the place on it in reading order.
  const find = (name, letter) => {
    const { setup, shown } = findCase(name);
    return drawSkewb(makeCube(setup), shown)
      .stickers.filter((sticker) => sticker.letter === letter)
      .map(({ key }) => getSideOfSkewbSpot(key) + getPlaceOnSkewbSide(key));
  };

  it("has three sides with five stickers", () => {
    const { sides, stickers } = drawSkewb(makeCube(""), ALL_SKEWB_STICKERS);
    expect(sides.map(({ key }) => key)).toEqual(["U", "F", "R"]);
    expect(stickers.map(({ letter }) => letter).join("")).toBe(
      "UUUUUFFFFFRRRRR"
    );
  });

  it("shows white where the words say it is, or not at all", () => {
    expect(find("skewbStart/front", "D")).toEqual(["F0"]);
    expect(find("skewbStart/right", "D")).toEqual(["R1"]);
    expect(find("skewbLayer/front", "D")).toEqual(["F0"]);
    expect(find("skewbLayer/right", "D")).toEqual(["R1"]);
    expect(find("skewbLayer/left", "D")).toEqual([]);
    expect(find("skewbLayer/back", "D")).toEqual([]);
  });

  it("shows how to hold the yellow corners and the last centres", () => {
    // On top at the upper left, and on the right at the lower right. The others are right.
    expect(find("skewbCorners/two", "U")).toEqual(["U3", "F1", "F3", "R3"]);
    expect(find("skewbCorners/four", "U")).toEqual(
      expect.arrayContaining(["U3", "R3"])
    );
    expect(find("skewbTop/top", "U")).toContain("U2");
    expect(find("skewbSides/one", "U")).toEqual(["R0", "R1", "R2", "R3", "R4"]);
    // The centre on top has the colour of the corners in front.
    const [front] = "FBRL"
      .split("")
      .filter((letter) => find("skewbSides/one", letter).includes("F0"));
    expect(find("skewbSides/one", front)).toContain("U2");
  });
});
