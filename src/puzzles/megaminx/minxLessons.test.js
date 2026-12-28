// Whether what the lessons say is true for the Megaminx beside them.
import { describe, expect, it } from "vitest";
import { STEPS, makeCase } from "../../lessons/lessons.js";
import { GREY_SIDES } from "./minxCases.js";
import { EASY_FACES, LAST_FACES, MORE_FACES } from "./minxLessons.js";
import { makeCube, sortSides, turnMinx, viewMinx } from "./minxMoves.js";
import { TOP_CORNERS, TOP_EDGES, TWIST_CORNER } from "./minxStages.js";

const getStep = (key) => STEPS.find((step) => step.key === key);

// How it looks before the first group of moves, or after some of them.
const look = (key, numDone = 0) => {
  const step = getStep(key);
  const { setup } = makeCase(step);
  return viewMinx(
    makeCube([setup, ...(step.moves ?? []).slice(0, numDone)].join(" "))
  );
};

const getPlace = (view, name) => sortSides(Object.values(view[name]));

// The colour that a place shows on this side.
const getColourAt = (view, place, side) =>
  Object.values(view)
    .filter((faces) => sortSides(Object.values(faces)) === sortSides(place))
    .flatMap((faces) =>
      Object.keys(faces).filter((letter) => faces[letter] === side)
    )[0];

const expectAt = (view, name, faces) =>
  expect([name, view[name]]).toEqual([name, faces]);

// The sides around the top, from the front to the right.
const AROUND = ["F", "R", "C", "G", "L"];

const findMatching = (view) =>
  AROUND.filter((side) => getColourAt(view, `U${side}`, side) === side);

const findPairs = (view) =>
  AROUND.filter((side, index) => {
    const [before, after] = [AROUND.at(index - 1), AROUND[(index + 1) % 5]];
    return (
      getColourAt(view, `U${side}${before}`, side) ===
      getColourAt(view, `U${side}${after}`, side)
    );
  });

const findGreyEdges = (view) =>
  AROUND.filter((side) => getColourAt(view, `U${side}`, "U") === "U");

describe("the lessons for a Megaminx", () => {
  it("bring the white edge to the side of its other colour", () => {
    expectAt(look("minxStar/turn"), "DH", { H: "H", D: "F" });
    expectAt(look("minxStar/flipped"), "DH", { D: "H", H: "F" });
    expectAt(look("minxStar/flipped", 2), "DH", { H: "H", D: "R" });
    expectAt(look("minxStar/far", 2), "DH", { H: "H", D: "F" });
    expectAt(look("minxStar/stuck"), "DH", { D: "H", H: "D" });
    expectAt(look("minxStar/stuck", 3), "DH", { H: "H", D: "R" });
  });

  it("hold a white corner above its gap, with white where they say", () => {
    for (const [key, side] of [
      ["find", "H"],
      ["right", "H"],
      ["left", "J"],
      ["front", "F"],
    ]) {
      const view = look(`minxCorners/${key}`);
      expect(getPlace(view, "DHJ")).toBe(sortSides("FHJ"));
      expect([key, view.DHJ.D]).toEqual([key, side]);
    }
    expect(look("minxCorners/front", 2).DHJ.D).toBe("H");
    expect(getPlace(look("minxCorners/stuck"), "DHJ")).toBe(sortSides("DHJ"));
    expect(look("minxCorners/stuck", 2).DHJ.D).toBe("H");
  });

  it("hold a lower edge at the side that it matches", () => {
    expectAt(look("minxEdges/find"), "HJ", { H: "H", J: "F" });
    expectAt(look("minxEdges/right"), "HJ", { H: "H", J: "F" });
    expectAt(look("minxEdges/left"), "HJ", { J: "J", H: "F" });
    expectAt(look("minxEdges/stuck"), "HJ", { H: "J", J: "H" });
  });

  it("fill the lower half of a side in the way that they say", () => {
    expectAt(look("minxSides/first", 1), "FJ", { F: "F", J: "R" });
    const corner = look("minxSides/corner");
    expect(getPlace(corner, "FHJ")).toBe(sortSides("FRH"));
    expect(corner.FHJ.F).toBe("F");
    expect(getPlace(look("minxSides/corner", 1), "FHJ")).toBe(sortSides("URF"));
    expect(look("minxSides/cornerFront").FHJ.F).toBe("R");
    // The corner comes to where its gap is, at the top right.
    const view = look("minxSides/cornerFront", 2);
    expect(getPlace(view, "FHJ")).toBe(sortSides("URF"));
    expect(getPlace(view, "FJ")).toBe(sortSides("RF"));
    expect(look("minxSides/edge", 1).FH).toEqual({ F: "F", H: "U" });
    expect(look("minxSides/edgeTop", 1).FH).toEqual({ F: "U", H: "R" });
  });

  it("fill the upper row as on a cube", () => {
    for (const [key, side] of [
      ["right", "R"],
      ["front", "F"],
      ["top", "U"],
    ]) {
      const view = look(`minxUpper/${key}`);
      expect(getPlace(view, "RFH")).toBe(sortSides("URF"));
      expect([key, view.RFH.H]).toEqual([key, side]);
    }
    expectAt(look("minxRing/front"), "RF", { F: "F", R: "U" });
    expectAt(look("minxRing/top"), "RF", { R: "R", F: "U" });
  });

  it("know which edges are grey on top", () => {
    expect(findGreyEdges(look("minxTopStar/apart"))).toEqual(["R", "G", "L"]);
    expect(findGreyEdges(look("minxTopStar/beside"))).toEqual(["C", "G", "L"]);
    expect(findGreyEdges(look("minxTopStar/four"))).toEqual(["L"]);
    expect(findGreyEdges(look("minxTopStar/four", 1))).toHaveLength(3);
  });

  it("know which edges and corners of the last layer are right", () => {
    for (const key of ["look", "once"]) {
      expect(findMatching(look(`minxTopEdges/${key}`))).toEqual(["F", "L"]);
      const view = look(`minxTopCorners/${key}`);
      const placed = TOP_CORNERS.filter(
        (name) => getPlace(view, name) === name
      );
      expect(placed.sort()).toEqual(
        [sortSides("UCG"), sortSides("URC")].sort()
      );
    }
    for (const name of TOP_EDGES) {
      expect(look("minxTopCorners/once")[name].U).toBe("U");
    }
  });

  it("twist corners, and only mix up what is below in between", () => {
    const isBelowRight = (view) =>
      Object.entries(view)
        .filter(([name]) => !name.includes("U"))
        .every(([, faces]) =>
          Object.entries(faces).every(([letter, side]) => letter === side)
        );
    for (const [key, side, times] of [
      ["four", "R", 2],
      ["more", "F", 4],
    ]) {
      const view = look(`minxTwist/${key}`);
      expect(isBelowRight(view)).toBe(true);
      expect(view.URF.U).toBe(side);
      expect(getStep(`minxTwist/${key}`).moves).toEqual(
        Array(times).fill(TWIST_CORNER)
      );
      const after = look(`minxTwist/${key}`, times);
      expect(after.URF.U).toBe("U");
      expect(isBelowRight(after)).toBe(false);
    }
    const next = look("minxTwist/next", 3);
    expect(getColourAt(next, "URF", "F")).toBe("U");
  });

  it("have pairs that are really beside each other", () => {
    for (const [key, numDone] of [
      ["ready", 0],
      ["readyLeft", 0],
      ["join", 1],
    ]) {
      const view = look(`minxPairs/${key}`, numDone);
      const edge = Object.values(view.HJ);
      const corner = Object.values(view.DHJ);
      expect(edge.every((side) => corner.includes(side))).toBe(true);
      expect([view.HJ.H, view.HJ.J]).toEqual([view.DHJ.H, view.DHJ.J]);
    }
  });
});

describe("the cases of the last layer", () => {
  it("are named after the number of wrong corners", () => {
    const numbers = { two: 2, three: 3, four: 4, five: 5 };
    for (const [name, corners] of Object.entries(GREY_SIDES)) {
      expect([name, corners.length]).toEqual([
        name,
        numbers[name.slice(0, -1)],
      ]);
    }
    const all = [...EASY_FACES, ...MORE_FACES, ...LAST_FACES];
    expect(all.sort()).toEqual(Object.keys(GREY_SIDES).sort());
  });

  it("have pairs of corners where the words say it", () => {
    const short = look("minxLastCorners/short");
    expect(findPairs(short).sort()).toEqual(["C", "L"]);
    const long = look("minxLastCorners/long");
    expect(findPairs(long)).toEqual([]);
    // Two neighbours on the right, and two at the back on the right.
    const isNeighbour = (one, other) =>
      [1, 4].includes((AROUND.indexOf(one) - AROUND.indexOf(other) + 5) % 5);
    const near = AROUND.filter((side, index) =>
      isNeighbour(
        getColourAt(long, `U${side}${AROUND.at(index - 1)}`, side),
        getColourAt(long, `U${side}${AROUND[(index + 1) % 5]}`, side)
      )
    );
    expect(near).toEqual(["R", "C"]);
  });

  it("say where the last edges belong", () => {
    const getGoal = (view, side) => getColourAt(view, `U${side}`, side);
    const [one, two, three, four] = ["one", "two", "three", "four"].map((key) =>
      look(`minxLastEdges/${key}`)
    );
    expect(findMatching(one)).toEqual(["F", "L"]);
    expect(getGoal(one, "R")).toBe("C");
    expect(findMatching(two)).toEqual(["C", "G"]);
    expect(getGoal(two, "F")).toBe("L");
    expect(findMatching(three)).toEqual([]);
    expect([getGoal(three, "F"), getGoal(three, "L")]).toEqual(["G", "R"]);
    expect(findMatching(four)).toEqual([]);
    expect([getGoal(four, "F"), getGoal(four, "R")]).toEqual(["C", "F"]);
    const twice = turnMinx(look("minxLastEdges/twice", 1), "y");
    expect(getStep("minxLastEdges/twice").moves[1]).toMatch(/^y /);
    expect(findGreyEdges(twice)).toHaveLength(5);
  });
});
