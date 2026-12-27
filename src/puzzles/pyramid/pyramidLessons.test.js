// What the lessons of the pyramid say has to be true for what they show.
import { describe, expect, it } from "vitest";
import { STEPS, makeCase } from "../../lessons/lessons.js";
import {
  countStages,
  locateStickers,
  viewStickers,
} from "../../solvers/stages.js";
import {
  getPlaceOnSide,
  getPyramidSpots,
  readPyramidStickers,
} from "./pyramidFacelets.js";
import { invertAlgorithm, makeCube } from "./pyramidMoves.js";
import { findPyramidFigure } from "./pyramidFigure.js";
import { solvePyramid, solvePyramidFast } from "./pyramidSolver.js";
import {
  FAST_PYRAMID_STAGES,
  LAST_THREE,
  LOWER_CENTRES,
  LOWER_EDGES,
  PYRAMID_STAGES,
  TOP_EDGES,
} from "./pyramidStages.js";

const getStep = (key) => STEPS.find((step) => step.key === key);

// After the first groups of moves of a step.
const makeStepPyramid = (key, numGroups = 0) => {
  const step = getStep(key);
  const moves = (step.moves ?? []).slice(0, numGroups).join(" ");
  return makeCube(`${makeCase(step).setup} ${moves}`);
};

const locate = (pyramid, name) => locateStickers(pyramid)[name];

const isRight = (pyramid, name) =>
  Object.entries(locate(pyramid, name)).every(
    ([letter, face]) => letter === face
  );

const isInPlace = (pyramid, name) =>
  Object.values(locate(pyramid, name)).sort().join("") ===
  [...name].sort().join("");

const count = (pyramid) => countStages(pyramid, PYRAMID_STAGES);

const getMatches = (key, numGroups, names, test) =>
  names.filter((name) => test(makeStepPyramid(key, numGroups), name)).length;

describe("what the lessons of the pyramid say", () => {
  it("three: the third turn solves it", () => {
    expect(
      [0, 1, 2, 3].map((n) => count(makeStepPyramid("pyraMoves/three", n)))
    ).toEqual([4, expect.any(Number), expect.any(Number), 4]);
    expect(count(makeStepPyramid("pyraMoves/three", 1))).toBeLessThan(4);
    expect(count(makeStepPyramid("pyraMoves/three", 2))).toBeLessThan(4);
  });

  it("whole: y brings blue to the front, and yellow stays below", () => {
    const view = viewStickers(makeStepPyramid("pyraMoves/whole", 1));
    expect(view.DR).toEqual({ D: "D", R: "F" });
  });

  it("centres: each turn brings one yellow to the bottom", () => {
    const names = Object.keys(locateStickers(makeCube(""))).filter((name) =>
      LOWER_CENTRES.includes(name)
    );
    expect(names).toHaveLength(3);
    expect(
      [0, 1, 2, 3].map((n) =>
        getMatches(
          "pyraTips/centres",
          n,
          names,
          (pyramid, name) => locate(pyramid, name).D === "D"
        )
      )
    ).toEqual([0, 1, 2, 3]);
  });

  it("find: the edge is on the left, green in front and yellow left", () => {
    const pyramid = makeStepPyramid("pyraBottom/find");
    expect(locate(pyramid, "DF")).toEqual({ F: "F", D: "L" });
  });

  it.each([
    ["fromLeft", "L"],
    ["fromRight", "R"],
  ])("%s: green faces you, and three moves put it in", (id, side) => {
    const key = `pyraBottom/${id}`;
    expect(locate(makeStepPyramid(key), "DF")).toEqual({ F: "F", D: side });
    expect(isRight(makeStepPyramid(key, 3), "DF")).toBe(true);
    expect(getMatches(key, 3, LOWER_EDGES, isRight)).toBe(3);
  });

  it("turnFirst: yellow faces you until the top turns", () => {
    const key = "pyraBottom/turnFirst";
    expect(locate(makeStepPyramid(key), "DF").D).toBe("F");
    expect(locate(makeStepPyramid(key, 1), "DF")).toEqual({ F: "F", D: "R" });
    expect(isRight(makeStepPyramid(key, 2), "DF")).toBe(true);
  });

  it("stuck: the edge is flipped in its place, and comes out", () => {
    const key = "pyraBottom/stuck";
    expect(locate(makeStepPyramid(key), "DF")).toEqual({ F: "D", D: "F" });
    expect(Object.values(locate(makeStepPyramid(key, 1), "DF"))).not.toContain(
      "D"
    );
    expect(locate(makeStepPyramid(key, 2), "DF")).toEqual({ F: "F", D: "R" });
    expect(isRight(makeStepPyramid(key, 3), "DF")).toBe(true);
  });

  it("match: the top centre matches after the turn, with all the edges", () => {
    expect(isRight(makeStepPyramid("pyraPlaces/match"), "LRF")).toBe(false);
    expect(isRight(makeStepPyramid("pyraPlaces/match", 1), "LRF")).toBe(true);
  });

  it("once and twice: when the edges get to their final places", () => {
    const inPlace = (key, n) => getMatches(key, n, TOP_EDGES, isInPlace);
    expect(inPlace("pyraPlaces/once", 0)).toBe(0);
    expect(inPlace("pyraPlaces/once", 3)).toBe(3);
    expect([0, 1, 2].map((n) => inPlace("pyraPlaces/twice", n))).toEqual([
      0, 0, 3,
    ]);
  });

  it("moves: the flipped edges are left and right, and then all is right", () => {
    const key = "pyraFlip/moves";
    const pyramid = makeStepPyramid(key);
    expect(TOP_EDGES.filter((name) => isRight(pyramid, name))).toEqual(["LR"]);
    expect(TOP_EDGES.every((name) => isInPlace(pyramid, name))).toBe(true);
    expect(count(makeStepPyramid(key, 2))).toBe(4);
  });

  it("holding: y brings the finished edge from the front to the back", () => {
    // The sides that it is on now.
    const findFinished = (n) => {
      const pyramid = makeStepPyramid("pyraFlip/holding", n);
      const finished = TOP_EDGES.filter((name) => isRight(pyramid, name));
      expect(finished).toHaveLength(1);
      return Object.values(viewStickers(pyramid)[finished[0]]).sort().join("");
    };
    expect(findFinished(0)).toContain("F");
    expect(findFinished(1)).toBe("LR");
    expect(count(makeStepPyramid("pyraFlip/holding", 3))).toBe(4);
  });

  it("all or none of the last edges are in place, and 0 or 2 are flipped", () => {
    for (let number = 0; number < 40; number++) {
      const places = makeCube(makeCase(getStep("pyraPlaces/mixed")).setup);
      if (isRight(places, "LRF")) {
        const inPlace = TOP_EDGES.filter((name) => isInPlace(places, name));
        expect([0, 3]).toContain(inPlace.length);
      }
      const flips = makeCube(makeCase(getStep("pyraFlip/mixed")).setup);
      expect(TOP_EDGES.filter((name) => !isRight(flips, name))).toHaveLength(2);
    }
  });
});

// The three stickers just below the top tip, from the left: an edge, a centre and an edge.
const readUpperRow = (pyramid, side) => {
  const stickers = readPyramidStickers(pyramid);
  return getPyramidSpots(side)
    .filter((spot) => [1, 2, 3].includes(getPlaceOnSide(spot)))
    .map((spot) => stickers[spot]);
};

// Like the lessons tell it: where an edge has the colour of the centre beside it, and
// which side the front looks like.
const describeRows = (pyramid) => {
  const rows = Object.fromEntries(
    [..."FRL"].map((side) => [side, readUpperRow(pyramid, side)])
  );
  const matches = Object.fromEntries(
    Object.entries(rows).map(([side, [left, centre, right]]) => [
      side,
      [left === centre && "left", right === centre && "right"].filter(Boolean),
    ])
  );
  const like = ["R", "L"].find((side) =>
    [rows.F[0], rows.F[2]].every((colour) => colour === rows[side][1])
  );
  return { matches, like };
};

const HOLDS = ["", "y", "y'"];

describe("what the lessons of the faster way say", () => {
  const see = (key, numGroups) => describeRows(makeStepPyramid(key, numGroups));
  const none = { F: [], R: [], L: [] };

  it("no match: any side can be in front, and it looks like another one", () => {
    for (const [name, like] of [
      ["roundRight", "R"],
      ["roundLeft", "L"],
    ]) {
      for (const hold of HOLDS) {
        const setup = invertAlgorithm(LAST_THREE[name]);
        expect(describeRows(makeCube(`${setup} ${hold}`.trim()))).toEqual({
          matches: none,
          like,
        });
      }
    }
    expect(see("pyraRound/look").matches).toEqual(none);
    expect(see("pyraRound/roundRight").like).toBe("R");
    expect(see("pyraRound/roundLeft").like).toBe("L");
  });

  it("turnFirst: only after the turn, the front looks like the left side", () => {
    const key = "pyraRound/turnFirst";
    expect(isRight(makeStepPyramid(key), "LRF")).toBe(false);
    expect(isRight(makeStepPyramid(key, 1), "LRF")).toBe(true);
    expect(see(key, 1)).toEqual({ matches: none, like: "L" });
  });

  it("two matches: where they are, and how to hold them", () => {
    const onTheRight = { F: ["right"], R: ["right"], L: [] };
    expect(see("pyraMixed/own").matches).toEqual(onTheRight);
    expect(see("pyraMixed/mixedRight").matches).toEqual(onTheRight);
    expect(see("pyraMixed/mixedLeft").matches).toEqual({
      F: ["left"],
      R: [],
      L: ["left"],
    });
    expect(see("pyraMixed/holding").matches).toEqual({
      F: [],
      R: ["right"],
      L: ["right"],
    });
    expect(see("pyraMixed/holding", 1).matches).toEqual(onTheRight);
    expect(see("pyraEdges/flip").matches).toEqual({
      F: [],
      R: ["right"],
      L: ["left"],
    });
    const decide = Object.values(see("pyraEdges/decide").matches).flat();
    expect(decide).toEqual(["left", "left"]);
  });

  it("there are no other cases than these five", () => {
    const seen = new Set();
    for (let number = 0; number < 200; number++) {
      const { setup } = makeCase(getStep("pyraEdges/mixed"));
      const pyramid = makeCube(setup);
      const parts = solvePyramidFast(pyramid);
      // One turn of the top at most, and one algorithm.
      expect(parts.length).toBeLessThanOrEqual(2);
      const last = parts.at(-1);
      if (last.note.id === "pyraMatch") continue;
      seen.add(last.note.id);
      const before = makeCube(
        [setup, ...parts.slice(0, -1).map(({ moves }) => moves)].join(" ")
      );
      const { matches, like } = describeRows(before);
      const all = Object.values(matches).flat().sort().join();
      expect([last.note.id, all, all ? null : like]).toEqual(
        {
          pyraRoundRight: ["pyraRoundRight", "", "R"],
          pyraRoundLeft: ["pyraRoundLeft", "", "L"],
          pyraMixedRight: ["pyraMixedRight", "right,right", null],
          pyraMixedLeft: ["pyraMixedLeft", "left,left", null],
          pyraFlipTwo: ["pyraFlipTwo", "left,right", null],
        }[last.note.id]
      );
    }
    expect(seen.size).toBe(5);
  });

  it("start: each turn makes a corner with its tip right", () => {
    const step = getStep("pyraSolveFaster/start");
    expect(step.moves.map((moves) => moves.split(" ").length)).toEqual([
      2, 2, 1,
    ]);
    const getWrong = (n) =>
      LOWER_CENTRES.flatMap((name) => [name, `t${name}`]).filter(
        (name) => !isRight(makeStepPyramid(step.key, n), name)
      ).length;
    expect([0, 1, 2, 3].map(getWrong)).toEqual([6, 4, 2, 0]);
  });

  it("full: about 25 moves, and fewer than before", () => {
    const countTurns = (parts) =>
      parts
        .flatMap(({ moves }) => moves.split(" "))
        .filter((move) => !move.startsWith("y")).length;
    let [numFast, numSlow] = [0, 0];
    for (let number = 0; number < 100; number++) {
      const pyramid = makeCube(makeCase(getStep("pyraSolveFaster/full")).setup);
      numFast += countTurns(solvePyramidFast(pyramid));
      numSlow += countTurns(solvePyramid(pyramid));
    }
    expect(numFast / 100).toBeGreaterThan(19);
    expect(numFast / 100).toBeLessThan(26);
    expect(numSlow / 100).toBeGreaterThan(numFast / 100 + 4);
  });
});

describe("the picture beside a pyramid", () => {
  it("stays as it was in the middle of the moves", () => {
    const setup = invertAlgorithm(LAST_THREE.mixedRight);
    expect(findPyramidFigure(makeCube(setup), "pyraEdges")).toMatchObject({
      isFinished: false,
      hasWays: false,
    });
    expect(findPyramidFigure(makeCube(`${setup} R'`), "pyraEdges")).toBeNull();
    expect(findPyramidFigure(makeCube("y"), "pyraEdges").isFinished).toBe(true);
    expect(countStages(makeCube("y"), FAST_PYRAMID_STAGES)).toBe(3);
    // Every edge is in its final place, but two are flipped.
    const flipped = makeCube(invertAlgorithm(LAST_THREE.flip));
    expect(findPyramidFigure(flipped, "pyraPlaces").isFinished).toBe(true);
    expect(findPyramidFigure(flipped, "pyraFlip").isFinished).toBe(false);
  });
});
