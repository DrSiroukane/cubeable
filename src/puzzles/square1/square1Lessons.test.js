// Whether what the lessons say is true for the Square-1 beside them.
import { describe, expect, it } from "vitest";
import { square1Lessons } from "../../localization/en/enSquare1.js";
import { STEPS, makeCase } from "../../lessons/lessons.js";
import { getColourOfSide } from "./square1Colours.js";
import { drawLayer, drawMiddle } from "./drawSquare1.js";
import { SQUARE1_FAST_LEVEL, SQUARE1_LESSONS } from "./square1Lessons.js";
import {
  SOLVED_STATE,
  canSlash,
  formatMove,
  getNameOfCode,
  getSolvedSquare1,
  isCorner,
  makeCube,
  makePieces,
  makeScramble,
  readState,
  turnState,
  viewState,
} from "./square1Moves.js";
import { solveSquare1, solveSquare1Fast } from "./square1Solver.js";
import {
  FAST_SQUARE1_STAGES,
  SQUARE1_STAGES,
  getShape,
  isCubeShape,
  isStar,
} from "./square1Stages.js";

const getStep = (key) => STEPS.find((step) => step.key === key);

const getStart = (key) => readState(makeCube(makeCase(getStep(key)).setup));

const isWhite = (code) => getNameOfCode(code).startsWith("D");

// Every letter once, from the cut in front to the right.
const list = (layer) =>
  [...layer].filter((code, unit) => code !== layer.at(unit - 1) || unit === 0);

const count = (layer, isOfKind) => list(layer).filter(isOfKind).length;
const countWhiteCorners = (layer) =>
  count(layer, (code) => isCorner(code) && isWhite(code));
const countWhiteEdges = (layer) =>
  count(layer, (code) => !isCorner(code) && isWhite(code));

// What each group of moves of a step leads to.
const getGroups = (key) => {
  let state = getStart(key);
  return getStep(key).moves.map((moves) => {
    state = turnState(state, moves);
    return state;
  });
};

const RIGHT = [0, 6];
const LEFT = [6, 12];

const getHalf = (layer, half) => layer.slice(...half);

describe("the lessons for a Square-1", () => {
  it("have a note for each group of moves", () => {
    for (const { id, steps } of SQUARE1_LESSONS) {
      for (const step of steps) {
        const words = square1Lessons[id].steps[step.id];
        expect(words.title).toBeTruthy();
        expect([step.id, words.notes?.length]).toEqual([
          step.id,
          step.moves?.length,
        ]);
      }
    }
  });

  it("start with a real one: 8 corners, 8 edges and 2 halves", () => {
    const names = getSolvedSquare1().map(({ name }) => name);
    expect(names).toHaveLength(18);
    expect(count(SOLVED_STATE.top, isCorner)).toBe(4);
    expect(count(SOLVED_STATE.bottom, isCorner)).toBe(4);
  });

  it("have a corner in the way after (2,0), and none after one more", () => {
    const [blocked, free, slashed, end] = getGroups("sq1Moves/blocked");
    expect(canSlash(blocked)).toBe(false);
    expect(canSlash(free)).toBe(true);
    expect(slashed.isFlipped).toBe(true);
    expect(end).toEqual(SOLVED_STATE);
  });

  it("keep three corners on top at the left before the last three", () => {
    const star = "CCCCCC";
    const [safe] = getGroups("sq1Star/three");
    expect(getHalf(getShape(safe.top), LEFT)).toBe(star);
    const [up, aside] = getGroups("sq1Star/below");
    expect(getHalf(getShape(up.top), RIGHT)).toBe(star);
    expect(getHalf(getShape(aside.top), LEFT)).toBe(star);
    for (const key of ["sq1Star/last", "sq1Star/longer"]) {
      expect(getHalf(getShape(getStart(key).top), LEFT)).toBe(star);
      expect(isStar(getGroups(key).at(-1))).toBe(true);
    }
    const [right] = getGroups("sq1Star/last");
    expect(getHalf(getShape(right.bottom), RIGHT)).toBe(star);
  });

  it("make the row below longer: two corners, and then three", () => {
    const getLongestRow = ({ bottom }) => {
      const shape = getShape(bottom);
      const rows = `${shape}${shape}`.match(/C+/g).map((row) => row.length / 2);
      return Math.max(...rows);
    };
    expect(getLongestRow(getStart("sq1Star/longer"))).toBe(1);
    const [two, three] = getGroups("sq1Star/longer");
    expect(getLongestRow(two)).toBe(2);
    expect(getLongestRow(three)).toBe(3);
  });

  it("have a star with the number of edges that the title says", () => {
    const getNumBetween = ({ bottom }) => {
      const layer = getShape(bottom);
      const start = layer.indexOf("Ce");
      const turned = layer.slice(start + 1) + layer.slice(0, start + 1);
      const between = turned.indexOf("C");
      return Math.min(between, 8 - between);
    };
    for (const [id, number] of Object.entries({
      count: 2,
      none: 0,
      one: 1,
      two: 2,
      three: 3,
      four: 4,
    })) {
      const start = getStart(`sq1Shape/${id}`);
      expect(isStar(start)).toBe(true);
      expect([id, getNumBetween(start)]).toEqual([id, number]);
      if (id !== "count") {
        expect(isCubeShape(getGroups(`sq1Shape/${id}`).at(-1))).toBe(true);
      }
    }
  });

  it("have as many white corners on top as the text says", () => {
    const numbers = { two: 2, one: 1, across: 2, four: 4 };
    for (const [id, number] of Object.entries(numbers)) {
      const key = `sq1Corners/${id}`;
      expect([id, countWhiteCorners(getStart(key).top)]).toEqual([id, number]);
      expect(countWhiteCorners(getGroups(key).at(-1).top)).toBe(0);
    }
    const [, two] = getGroups("sq1Corners/one");
    expect(countWhiteCorners(two.top)).toBe(2);
    const [, three, again] = getGroups("sq1Corners/across");
    expect([three, again].map(({ top }) => countWhiteCorners(top))).toEqual([
      3, 2,
    ]);
    // The small turn keeps the shape.
    const [, slashed] = getGroups("sq1Corners/small");
    expect(isCubeShape(slashed)).toBe(true);
    expect(countWhiteCorners(slashed.top)).toBe(2);
  });

  it("say how to hold 1 white corner, or 3, so that two come together", () => {
    const [one] = getGroups("sq1Corners/one");
    const three = { ...one, top: one.bottom, bottom: one.top };
    const isYellow = (code) => !isWhite(code);
    const QUARTERS = ["0", "3", "6", "-3"];

    // The corners of a half, first the one in front.
    const getCorners = (layer, half) => {
      const corners = list(getHalf(layer, half)).filter(isCorner);
      return half === RIGHT ? corners : corners.reverse();
    };

    for (const [start, numWhite, isOne] of [
      [one, 1, isWhite],
      [three, 3, isYellow],
    ]) {
      expect(countWhiteCorners(start.top)).toBe(numWhite);
      const results = QUARTERS.flatMap((top) =>
        QUARTERS.map((bottom) => turnState(start, `(${top},${bottom})`))
      )
        .filter(
          ({ top, bottom }) =>
            !getCorners(top, RIGHT).some(isOne) &&
            getCorners(bottom, RIGHT).filter(isOne).length === 1
        )
        .map((state) => {
          const isAboveInFront = isOne(getCorners(state.top, LEFT)[0]);
          const isBelowInFront = isOne(getCorners(state.bottom, RIGHT)[0]);
          const slashed = turnState(state, "/");
          // Next to each other: a turn of the top brings both to the right.
          const areTogether = QUARTERS.some((turn) =>
            getCorners(turnState(slashed, `(${turn},0)`).top, RIGHT).every(
              isOne
            )
          );
          expect(areTogether).toBe(isAboveInFront !== isBelowInFront);
          return areTogether;
        });
      expect(new Set(results)).toEqual(new Set([true, false]));
    }
  });

  it("have as many white edges on top as the text says", () => {
    expect(countWhiteEdges(getStart("sq1Edges/two").top)).toBe(2);
    const { top, bottom } = getStart("sq1Edges/one");
    expect(countWhiteEdges(top)).toBe(1);
    // White on top at the right, and yellow below in front.
    expect(isWhite(top[3])).toBe(true);
    expect(isWhite(bottom[0])).toBe(false);
  });

  it("have the pair at the back, and the wrong ones in front", () => {
    const read = (layer) => list(layer).filter(isCorner).join("");
    // From the front on the right: only the two in front are wrong.
    const { top } = getStart("sq1Places/top");
    expect(read(top)).toBe("DBCA");
    expect(read(getStart("sq1Places/look").top)).toBe("DBCA");
    const { bottom } = getStart("sq1Places/bottom");
    expect(read(bottom)).toBe("HFGE");
    // Opposite ones have changed places, so nobody has a neighbour with the same colour.
    const none = read(getStart("sq1Places/none").top);
    expect("ABCDA").not.toContain(none.slice(0, 2));
    expect("ABCDA").not.toContain(none.slice(1, 3));
    expect("ABCDA").not.toContain(none.slice(2));
  });

  it("have the edges in front and on the right in the wrong place", () => {
    const read = (layer) => [0, 3, 6, 9].map((unit) => layer[unit]).join("");
    for (const id of ["look", "swap"]) {
      const { top, bottom } = getStart(`sq1Sides/${id}`);
      expect([read(top), read(bottom)]).toEqual(["bacd", "fegh"]);
    }
    const last = getStart("sq1Sides/last");
    expect([read(last.top), read(last.bottom)]).toEqual(["bacd", "efgh"]);
    const again = getStart("sq1Sides/again");
    expect(again.bottom).toBe(SOLVED_STATE.bottom);
  });

  it("start every exercise where / goes", () => {
    for (const { id, makeMix } of SQUARE1_STAGES) {
      for (let count = 0; count < 150; count++) {
        const state = readState(makeCube(makeMix()));
        expect([id, canSlash(state)]).toEqual([id, true]);
      }
    }
  });

  it("need the last algorithms about half of the time", () => {
    let numLast = 0;
    let numMiddle = 0;
    const NUM = 150;
    for (let index = 0; index < NUM; index++) {
      const parts = solveSquare1(
        makeCube(makeScramble().map(formatMove).join(" "))
      );
      const has = (note) => parts.some((part) => part.note?.id === note);
      if (has("sq1LastPair")) numLast++;
      if (has("sq1FixMiddle")) numMiddle++;
    }
    for (const number of [numLast, numMiddle]) {
      expect(number).toBeGreaterThan(NUM * 0.25);
      expect(number).toBeLessThan(NUM * 0.75);
    }
  });
});

describe("the faster way", () => {
  // In front, on the right, at the back and on the left.
  const readSides = (layer) => [0, 3, 6, 9].map((unit) => layer[unit]);
  const readColours = (layer) =>
    readSides(layer)
      .map((code) => (isWhite(code) ? "w" : "y"))
      .join("");
  const readCorners = (layer) => list(layer).filter(isCorner).join("");
  const countPairs = (layer, solved) => {
    const corners = readCorners(layer).slice(0, 4);
    const row = solved + solved;
    return [...corners].filter((code, index) =>
      row.includes(code + corners[(index + 1) % 4])
    ).length;
  };
  const countBothPairs = ({ top, bottom }) => [
    countPairs(top, "ABCD"),
    countPairs(bottom, "EFGH"),
  ];

  it("has the white edges where the text says", () => {
    const { top, bottom } = getStart("sq1Colours/neighbours");
    expect([readColours(top), readColours(bottom)]).toEqual(["wyyw", "yyww"]);
    const others = getStart("sq1Colours/others");
    expect(countWhiteEdges(others.top)).toBe(3);
    const [once, held] = getGroups("sq1Colours/others");
    expect(countWhiteEdges(once.top)).toBe(1);
    expect(readColours(held.top)).toBe("ywyy");
    expect(readColours(held.bottom)[0]).toBe("y");
  });

  it("has as many pairs in both layers as the title says", () => {
    const pairs = {
      count: [1, 0],
      pairs: [1, 1],
      none: [0, 0],
      noneOnTop: [0, 1],
      noneBelow: [1, 0],
      rest: [0, 4],
    };
    for (const [id, wanted] of Object.entries(pairs)) {
      const key = `sq1BothCorners/${id}`;
      expect([id, countBothPairs(getStart(key))]).toEqual([id, wanted]);
      if (id === "count") continue;
      expect(countBothPairs(getGroups(key).at(-1))).toEqual([4, 4]);
    }
    const [once] = getGroups("sq1BothCorners/rest");
    expect(countBothPairs(once)).toEqual([1, 1]);
  });

  it("holds the pairs where the text says", () => {
    // From the front on the right: at the back are the second and the third one, and on the
    // left the third and the fourth one.
    const both = getStart("sq1BothCorners/pairs");
    expect(readCorners(both.top).slice(1, 3)).toBe("BC");
    expect(readCorners(both.bottom).slice(1, 3)).toBe("FG");
    for (const id of ["count", "noneBelow"]) {
      const { top } = getStart(`sq1BothCorners/${id}`);
      expect(readCorners(top).slice(2, 4)).toBe("CD");
    }
    const { bottom } = getStart("sq1BothCorners/noneOnTop");
    expect(readCorners(bottom).slice(2, 4)).toBe("GH");
  });

  it("has the wrong edges where the text says", () => {
    const read = (key) => {
      const { top, bottom } = getStart(key);
      return [top, bottom].map((layer) => readSides(layer).join(""));
    };
    expect(read("sq1BothEdges/count")).toEqual(["cbad", "gfeh"]);
    expect(read("sq1BothEdges/swap")).toEqual(["bacd", "fegh"]);
    expect(read("sq1BothEdges/opposite")).toEqual(["cbad", "gfeh"]);
    // The one in front belongs at the back on top, and on the right below.
    expect(read("sq1BothEdges/three")).toEqual(["cabd", "fgeh"]);
    expect(read("sq1BothEdges/last")).toEqual(["bacd", "efgh"]);
  });

  it("begins with four wrong ones on top, then three and three", () => {
    // How many edges have their own corner on the right.
    const countRight = (layer, solved) => {
      const row = list(layer).join("");
      const wanted = solved + solved;
      return [...(row + row).matchAll(/[a-h](?=[A-H])/g)]
        .slice(0, 4)
        .filter(({ 0: edge, index }) =>
          wanted.includes(edge + (row + row)[index + 1])
        ).length;
    };
    const count = ({ top, bottom }) => [
      countRight(top, "aAbBcCdD"),
      countRight(bottom, "eEfFgGhH"),
    ];
    expect(count(getStart("sq1BothEdges/others"))).toEqual([0, 2]);
    expect(count(getGroups("sq1BothEdges/others")[0])).toEqual([1, 1]);
  });

  it("reaches the goal of each step with its moves", () => {
    const steps = STEPS.filter(
      ({ lesson, moves }) => lesson.level === SQUARE1_FAST_LEVEL && moves
    );
    expect(steps).toHaveLength(13);
    for (const { key, goal } of steps) {
      const end = getGroups(key).at(-1);
      if (!goal) {
        expect(end).toEqual(SOLVED_STATE);
        continue;
      }
      const { isReached } = FAST_SQUARE1_STAGES.find(({ id }) => id === goal);
      expect([key, isReached(viewState(getStart(key)))]).toEqual([key, false]);
      expect([key, isReached(viewState(end))]).toEqual([key, true]);
    }
  });

  it("needs a quarter fewer moves, and says what is true", () => {
    const count = { slow: 0, fast: 0 };
    const countMoves = (parts) =>
      parts.reduce((sum, { moves }) => sum + moves.split(" ").length, 0);
    for (let index = 0; index < 60; index++) {
      const cube = makeCube(makeScramble().map(formatMove).join(" "));
      const parts = solveSquare1Fast(cube);
      count.slow += countMoves(solveSquare1(cube));
      count.fast += countMoves(parts);
      let state = readState(cube);
      for (const { note, moves } of parts) {
        const pairs = isCubeShape(state) && countBothPairs(state);
        const wanted = {
          sq1BothPairs: [1, 1],
          sq1NoPairs: [0, 0],
          sq1NoneOnTop: [0, 1],
          sq1NoneBelow: [1, 0],
        }[note.id];
        if (wanted) expect([note.id, pairs]).toEqual([note.id, wanted]);
        if (note.id === "sq1PairsTwice") {
          expect(pairs.toSorted()).toEqual([0, 4]);
        }
        state = turnState(state, moves);
        if (note.id === "sq1AcrossFirst") {
          expect(countWhiteEdges(state.top)).toBe(1);
        }
      }
      expect(state).toEqual(SOLVED_STATE);
      // At most one algorithm more than what the lessons say.
      const countOf = (stage) =>
        parts.filter((part) => part.stage === stage).length;
      expect(countOf("sq1Colours")).toBeLessThanOrEqual(2);
      expect(countOf("sq1BothCorners")).toBeLessThanOrEqual(2);
    }
    expect(count.fast).toBeLessThan(0.85 * count.slow);
  });
});

describe("the colours", () => {
  it("are those of a cube that is held with red in front", () => {
    // With yellow on top, green is on the right of red, and blue on the left.
    expect([..."UDFRBL"].map(getColourOfSide).join("")).toBe("UDLFRB");
  });
});

describe("the flat picture", () => {
  const find = (drawings, name) =>
    drawings.find((drawing) => drawing.name === name);

  it("has the front below on top, and above in the lower layer", () => {
    const upper = drawLayer(getSolvedSquare1(), "U");
    const lower = drawLayer(getSolvedSquare1(), "D");
    expect(upper).toHaveLength(8);
    expect(find(upper, "UF").middle[1]).toBeGreaterThan(0.5);
    expect(find(lower, "DF").middle[1]).toBeLessThan(-0.5);
    // Right is right in both of them.
    expect(find(upper, "UR").middle[0]).toBeGreaterThan(0.5);
    expect(find(lower, "DR").middle[0]).toBeGreaterThan(0.5);
  });

  it("shows the colours of the sides where they are", () => {
    const getSide = (state, layer, name, letter) =>
      find(drawLayer(makePieces(state), layer), name).stickers.find(
        (sticker) => sticker.letter === letter
      ).middle;
    const [x, y] = getSide(SOLVED_STATE, "U", "URF", "F");
    expect(y).toBeGreaterThan(1);
    expect(x).toBeLessThan(1);
    expect(getSide(SOLVED_STATE, "U", "URF", "R")[0]).toBeGreaterThan(1);
    expect(getSide(SOLVED_STATE, "D", "DLB", "L")[0]).toBeLessThan(-1);
    // Turned over, the corner from the back is in front.
    const turned = turnState(SOLVED_STATE, "(1,0) /");
    const inFront = find(drawLayer(makePieces(turned), "D"), "URB");
    expect(inFront.middle[1]).toBeLessThan(0);
    expect(getSide(turned, "D", "URB", "R")[0]).toBeGreaterThan(1);
  });

  it("only has the letters of the colours that a lesson shows", () => {
    const drawings = drawLayer(getSolvedSquare1(), "U", ["URF:U", "UF"]);
    const getLetters = (name) =>
      find(drawings, name).stickers.map(({ letter }) => letter);
    expect(getLetters("URF")).toEqual(["U", null, null]);
    expect(getLetters("UF")).toEqual(["U", "F"]);
    expect(getLetters("UB")).toEqual([null, null]);
  });

  it("shows whether the middle is straight", () => {
    expect(drawMiddle(false).at(-1).to).toBe(1);
    const [small, turned] = drawMiddle(true);
    expect(turned.letter).toBe("B");
    expect(turned.to - turned.from).toBeCloseTo(small.to);
  });
});
