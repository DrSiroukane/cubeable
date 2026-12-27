// Whether what the lessons say is true for the Skewb beside them.
import { describe, expect, it } from "vitest";
import { STEPS, makeCase } from "../../lessons/lessons.js";
import { viewStickers } from "../../solvers/stages.js";
import { SKEWB_LESSONS } from "./skewbLessons.js";
import {
  formatMove,
  invertAlgorithm,
  makeCube,
  makeScramble,
  nameAfterCorner,
  nameAfterCorners,
  turnSkewb,
} from "./skewbMoves.js";
import { solveSkewb, solveSkewbFast } from "./skewbSolver.js";
import {
  LAST_CENTRES,
  LAST_CORNERS,
  LAST_ENDS,
  MOVE_CENTRES,
  PUT,
  SKEWB_CENTRES,
  TURN_CORNERS,
  TWIST,
  WHITE_SKEWB_CORNERS,
  YELLOW_SKEWB_CORNERS,
  isRight,
} from "./skewbStages.js";

const getStep = (key) => STEPS.find((step) => step.key === key);

const makeStart = (key) => viewStickers(makeCube(makeCase(getStep(key)).setup));

const sort = (faces) => [...faces].sort().join("");

const getPieceAt = (view, place) =>
  Object.keys(view).find(
    (name) => sort(Object.values(view[name])) === sort(place)
  );

// Where the sticker of a colour is on the piece at this place.
const getFaceOf = (view, place, colour) =>
  view[getPieceAt(view, place)][colour];

const countRight = (view, names) =>
  names.filter(isRight(nameAfterCorners(view))).length;

const CENTRES_ASIDE = ["L", "R", "F", "B"];

// The colour of the corners at a face, if it is the same for all of them.
const getColourOfFace = (view, face) => {
  const colours = Object.values(view)
    .filter((stickers) => Object.keys(stickers).length === 3)
    .flatMap((stickers) =>
      Object.keys(stickers).filter((colour) => stickers[colour] === face)
    );
  return new Set(colours).size === 1 ? colours[0] : null;
};

describe("the lessons for a Skewb", () => {
  it("hold it with yellow on top, green in front and orange on the right", () => {
    const view = makeStart("skewbMeet/hold");
    expect(view.U.U).toBe("U");
    expect(view.F.F).toBe("F");
    expect(view.R.R).toBe("R");
  });

  it("bring the first white corner down from the left and from the right", () => {
    const left = makeStart("skewbStart/fromLeft");
    expect(left.DLB.D).toBe("F");
    expect(getPieceAt(left, "ULF")).toBe("DLB");
    const right = makeStart("skewbStart/fromRight");
    expect(right.DLB.D).toBe("R");
    expect(getPieceAt(right, "URB")).toBe("DLB");
  });

  it("have a white corner beside the centre about half of the time", () => {
    const numDone = Array.from({ length: 200 }, () =>
      solveSkewb(makeCube(makeScramble().map(formatMove).join(" ")))
    ).filter(([first]) => first.stage !== "skewbStart").length;
    expect(numDone).toBeGreaterThan(60);
  });

  it("show the corner and its white sticker where the text says", () => {
    const places = {
      "skewbLayer/find": ["ULF", "F"],
      "skewbLayer/front": ["ULF", "F"],
      "skewbLayer/right": ["URB", "R"],
      "skewbLayer/rule": ["URB", "R"],
      "skewbLayer/away": ["ULF", "L"],
      "skewbLayer/stuck": ["DRF", "F"],
    };
    for (const [key, [place, face]] of Object.entries(places)) {
      expect([key, getFaceOf(makeStart(key), place, "D")]).toEqual([key, face]);
    }
    const second = turnSkewb(makeStart("skewbLayer/away"), `${PUT.left} y2`);
    expect(getFaceOf(second, "URB", "D")).toBe("B");
    const out = turnSkewb(makeStart("skewbLayer/stuck"), PUT.front);
    expect(getFaceOf(out, "URB", "D")).toBe("R");
  });

  it("have one rule for the four ways to put a corner in", () => {
    const solved = viewStickers(makeCube(""));
    for (const [from, algorithm] of Object.entries(PUT)) {
      const view = turnSkewb(solved, invertAlgorithm(algorithm));
      const place = sort(Object.values(view.DRF));
      const [open, middle, close] = algorithm.split(" ");
      const isInFrontOrBack = ["front", "back"].includes(from);
      expect([open, close]).toEqual(
        isInFrontOrBack ? ["R", "R'"] : ["L'", "L"]
      );
      expect(middle).toBe(place === sort("ULF") ? "U'" : "U");
    }
  });

  it("take every corner out that is stuck", () => {
    // By where white is: in front in the gap, on the right in the gap, and on top.
    const solved = viewStickers(makeCube(""));
    const isPutIn = (view) =>
      Object.values(PUT).some((algorithm) =>
        isRight(turnSkewb(view, algorithm))("DRF")
      );
    const inFront = turnSkewb(
      solved,
      invertAlgorithm(`${PUT.front} ${PUT.right}`)
    );
    expect(isPutIn(turnSkewb(inFront, PUT.front))).toBe(true);
    const onTheRight = turnSkewb(
      solved,
      invertAlgorithm(`${PUT.right} ${PUT.front}`)
    );
    expect(getFaceOf(onTheRight, "DRF", "D")).toBe("R");
    expect(isPutIn(turnSkewb(onTheRight, PUT.right))).toBe(true);
    for (const [place, out, next] of [
      ["ULF", PUT.front, [PUT.right, PUT.front]],
      ["URB", PUT.right, [PUT.front, PUT.right]],
    ]) {
      const onTop = turnSkewb(
        solved,
        invertAlgorithm([out, ...next].join(" "))
      );
      expect(getFaceOf(onTop, place, "D")).toBe("U");
      expect(getPieceAt(turnSkewb(onTop, out), "DRF")).toBe("DRF");
    }
  });

  it("only leave yellow corners that are twisted in opposite pairs", () => {
    const isPair = (one, other) =>
      ["ULF,URB", "URF,ULB"].includes([one, other].join());
    for (let count = 0; count < 100; count++) {
      const scramble = makeScramble().map(formatMove).join(" ");
      const moves = solveSkewb(makeCube(scramble), "skewbLayer")
        .map((part) => part.moves)
        .join(" ");
      const view = nameAfterCorners(
        viewStickers(makeCube(`${scramble} ${moves}`))
      );
      const twisted = YELLOW_SKEWB_CORNERS.filter(
        (name) => !isRight(view)(name)
      );
      for (const name of YELLOW_SKEWB_CORNERS) {
        expect(sort(Object.values(view[name]))).toBe(sort(name));
      }
      expect([0, 2, 4]).toContain(twisted.length);
      if (twisted.length === 2) {
        expect(isPair(...twisted) || isPair(...twisted.toReversed())).toBe(
          true
        );
      }
    }
  });

  it("show yellow at the upper left and at the lower right", () => {
    const isReady = (view) =>
      getFaceOf(view, "ULF", "U") === "U" &&
      getFaceOf(view, "DRF", "U") === "R" &&
      WHITE_SKEWB_CORNERS.every((name) => view[name].D === "B");
    expect(isReady(makeStart("skewbCorners/look"))).toBe(true);
    expect(isReady(makeStart("skewbCorners/turn"))).toBe(true);
    const twice = makeStart("skewbCorners/twice");
    expect(countRight(twice, YELLOW_SKEWB_CORNERS)).toBe(0);
    expect(isReady(twice)).toBe(true);
    const after = turnSkewb(twice, TURN_CORNERS);
    expect(countRight(after, YELLOW_SKEWB_CORNERS)).toBe(2);
    expect(isReady(turnSkewb(after, "z"))).toBe(true);
  });

  it("have the yellow centre on top, and the yellow corners in front", () => {
    for (const key of ["skewbTop/goal", "skewbTop/move"]) {
      const view = makeStart(key);
      expect(view.U.U).toBe("U");
      expect(getColourOfFace(view, "F")).toBe("U");
      expect(getColourOfFace(view, "B")).toBe("D");
    }
  });

  it("hold the last centres like the text says", () => {
    const getTop = (view) =>
      Object.keys(view).find((name) => view[name][name] === "U");
    const isAside = (view) =>
      view.U.U === "R" &&
      view.D.D === "L" &&
      getColourOfFace(view, "R") === "U";

    for (const key of ["skewbSides/look", "skewbSides/once"]) {
      const view = makeStart(key);
      expect(isAside(view)).toBe(true);
      expect(countRight(view, CENTRES_ASIDE)).toBe(1);
      // The one at the back is right, and the top belongs in front.
      const back = Object.keys(view).find((name) => view[name][name] === "B");
      expect(getColourOfFace(view, "B")).toBe(back);
      expect(getColourOfFace(view, "F")).toBe(getTop(view));
    }

    const other = makeStart("skewbSides/holding");
    expect(getColourOfFace(other, "D")).toBe(getTop(other));
    const turned = turnSkewb(other, "z2");
    expect(getColourOfFace(turned, "F")).toBe(getTop(turned));

    const none = makeStart("skewbSides/none");
    expect(isAside(none)).toBe(true);
    expect(countRight(none, CENTRES_ASIDE)).toBe(0);
    const after = turnSkewb(none, MOVE_CENTRES);
    expect(countRight(after, CENTRES_ASIDE)).toBe(1);
    const front = Object.keys(after).find((name) => after[name][name] === "F");
    expect(getColourOfFace(after, "F")).toBe(front);
  });

  it("get one right after doing the moves once, from every side", () => {
    // Both ways in which none can be right, and all four sides on top.
    const start = makeStart("skewbSides/none");
    const others = ["", "x", "x'", "x2", "z2", "z2 x", "z2 x'", "z2 x2"];
    for (const hold of others) {
      const after = turnSkewb(turnSkewb(start, hold), MOVE_CENTRES);
      expect(countRight(after, CENTRES_ASIDE)).toBe(1);
    }
  });

  it("have a note for each group of moves", async () => {
    const { skewbLessons } = await import("../../localization/en/enSkewb.js");
    for (const { id, steps } of SKEWB_LESSONS) {
      for (const step of steps) {
        const words = skewbLessons[id].steps[step.id];
        expect(words.title).toBeTruthy();
        expect(words.notes?.length).toBe(step.moves?.length);
      }
    }
  });
});

describe("what the lessons of the faster way say", () => {
  const PLACES = ["ULF", "URF", "URB", "ULB"];

  // Which way the yellow stickers of the corners on top look, by place.
  const readYellow = (view) =>
    PLACES.map((place) => getFaceOf(view, place, "U")).join("");

  const isWhiteBelow = (view) =>
    view.D.D === "D" && getColourOfFace(view, "D") === "D";

  // The centre at each face that belongs somewhere else: { from: to }.
  const findWays = (view) => {
    const faces = [..."UFRBLD"];
    const places = Object.fromEntries(
      faces.map((face) => [getColourOfFace(view, face), face])
    );
    return Object.fromEntries(
      SKEWB_CENTRES.map((name) => [view[name][name], places[name]]).filter(
        ([from, to]) => from !== to
      )
    );
  };

  const OPPOSITE = { U: "D", D: "U", F: "B", B: "F", R: "L", L: "R" };
  const hasOpposites = (faces) =>
    faces.some((face) => faces.includes(OPPOSITE[face]));

  it("start with white below and green in front, for each case", () => {
    for (const [name, algorithm] of Object.entries({
      ...LAST_CORNERS,
      ...LAST_CENTRES,
    })) {
      const view = viewStickers(
        makeCube(`${LAST_ENDS[name]} ${invertAlgorithm(algorithm)}`)
      );
      expect([name, view.DLF]).toEqual([name, { D: "D", L: "L", F: "F" }]);
      expect(isWhiteBelow(view)).toBe(true);
    }
  });

  it("the yellow corners: once with none on top, twice with two", () => {
    for (const key of ["skewbTwist/idea", "skewbTwist/four"]) {
      expect(readYellow(makeStart(key))).toBe("LFBL");
    }
    const two = makeStart("skewbTwist/two");
    expect(readYellow(two)).toBe("FURU");
    const between = turnSkewb(two, `${TWIST} x`);
    expect(isWhiteBelow(between)).toBe(true);
    expect(readYellow(between)).toBe("LFBL");

    // Nothing in front, and two at the back.
    const held = makeStart("skewbTwist/holding");
    expect(readYellow(held)).toBe("LRBB");
    expect(readYellow(turnSkewb(held, "y'"))).toBe("LFBL");
  });

  it("the row: the middle one in front, and on top what belongs there", () => {
    expect(findWays(makeStart("skewbRow/idea"))).toEqual({
      U: "F",
      F: "B",
      B: "U",
    });
    // The front corners have the colour of the centre at the back, on the left or on the
    // right after it is on top.
    for (const [name, hold, from] of [
      ["overTop", "x'", "U"],
      ["aroundRight", "z", "L"],
      ["aroundLeft", "z'", "R"],
    ]) {
      const view = makeStart(`skewbRow/${name}`);
      expect(isWhiteBelow(view)).toBe(true);
      expect(findWays(view)[from]).toBe("F");
      expect(findWays(turnSkewb(view, hold))).toEqual({
        U: "F",
        F: "D",
        D: "U",
      });
    }
  });

  it("only one is right: how to hold it", () => {
    const front = { U: "L", L: "U", R: "B", B: "R" };
    expect(findWays(makeStart("skewbFive/one"))).toEqual(front);
    expect(findWays(makeStart("skewbFive/swapFront"))).toEqual(front);
    expect(findWays(makeStart("skewbFive/swapRight"))).toEqual({
      U: "B",
      B: "U",
      F: "L",
      L: "F",
    });
    const decide = makeStart("skewbFive/decide");
    expect(findWays(decide).F).toBeUndefined();
    expect(decide.U.U).toBe("R");
    const held = turnSkewb(decide, "y'");
    expect(findWays(held).R).toBeUndefined();
    expect(held.U.U).toBe("B");
  });

  it("others: the wrong ones touch one corner first, and then are in a row", () => {
    const view = makeStart("skewbFive/others");
    expect(isWhiteBelow(view)).toBe(true);
    const ways = findWays(view);
    expect(Object.keys(ways).sort()).toEqual(["F", "R", "U"]);
    expect(ways.R).toBe("F");
    const after = turnSkewb(view, `z' ${MOVE_CENTRES}`);
    expect(findWays(after)).toEqual({ U: "R", R: "D", D: "U" });
  });

  it("decide: what one algorithm can do, and what takes two", () => {
    const seen = {};
    for (let number = 0; number < 200; number++) {
      const { setup } = makeCase(getStep("skewbFive/mixed"));
      const view = viewStickers(makeCube(setup));
      const parts = solveSkewbFast(makeCube(setup));
      const ways = findWays(view);
      const wrong = Object.keys(ways);
      const yellow = view.U.U;
      const right = [..."FRBL"].filter((face) => !wrong.includes(face));
      const isRow = wrong.length === 3 && hasOpposites(wrong);
      const isSwap =
        wrong.length === 4 &&
        right.length === 1 &&
        ways.U !== right[0] &&
        yellow !== OPPOSITE[right[0]] &&
        wrong.includes("U");
      expect(parts.length).toBe(isRow || isSwap ? 1 : 2);
      const { id } = parts[0].note;
      expect(id).toMatch(
        isRow
          ? /^skewbRow$/
          : isSwap
            ? /^skewbSwap(Front|Right)$/
            : wrong.length === 4 && right.length === 1
              ? /^skewbSwapTwice$/
              : /^skewb(OneMore|Opposite)$/
      );
      seen[id] = (seen[id] ?? 0) + 1;
    }
    expect(Object.keys(seen).length).toBeGreaterThanOrEqual(5);
  });

  it("the first of two always makes at least one more centre right", () => {
    for (let number = 0; number < 100; number++) {
      const { setup } = makeCase(getStep("skewbFive/mixed"));
      const view = viewStickers(makeCube(setup));
      const [{ note, moves }] = solveSkewbFast(makeCube(setup));
      if (note.id !== "skewbOneMore") continue;
      const held = turnSkewb(view, moves.slice(0, -MOVE_CENTRES.length).trim());
      expect(findWays(held).U).toBe("F");
      expect(findWays(turnSkewb(view, moves)).F).toBeUndefined();
    }
  });

  it("yellow opposite the only right one: the two algorithms after each other", () => {
    let count = 0;
    for (let number = 0; number < 200; number++) {
      const { setup } = makeCase(getStep("skewbFive/mixed"));
      const view = viewStickers(makeCube(setup));
      const parts = solveSkewbFast(makeCube(setup));
      if (parts[0].note.id !== "skewbSwapTwice") continue;
      count++;
      const { swapFront } = LAST_CENTRES;
      expect(parts[0].moves).toMatch(swapFront);
      const hold = parts[0].moves.slice(0, -swapFront.length).trim();
      const held = turnSkewb(view, hold);
      expect(findWays(held).F).toBeUndefined();
      expect(held.U.U).toBe("B");
      expect(parts[1].note.id).toMatch(/^skewbSwap(Front|Right)$/);
    }
    expect(count).toBeGreaterThan(0);
  });

  it("start: three corners go in, one after the other", () => {
    const step = getStep("skewbSolveFaster/start");
    let view = makeStart(step.key);
    const count = () =>
      Math.max(
        ...WHITE_SKEWB_CORNERS.filter((name) => view[name].D === view.D.D).map(
          (name) =>
            WHITE_SKEWB_CORNERS.filter(isRight(nameAfterCorner(view, name)))
              .length
        )
      );
    expect(count()).toBe(1);
    step.moves.forEach((moves, index) => {
      view = turnSkewb(view, moves);
      expect(count()).toBe(index + 2);
    });
  });
});
