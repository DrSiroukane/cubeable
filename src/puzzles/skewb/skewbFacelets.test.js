import { describe, expect, it } from "vitest";
import { viewStickers } from "../../solvers/stages.js";
import {
  SKEWB_SIDES,
  findSkewbProblem,
  findSkewbSetup,
  getSkewbSpots,
  makeEmptySkewb,
  putSkewbTogether,
  readSkewbStickers,
  turnSkewbSide,
} from "./skewbFacelets.js";
import { SKEWB_HOLDS, makeCube, makeScramble } from "./skewbMoves.js";
import { solveSkewb } from "./skewbSolver.js";

const scramble = (index) =>
  `${SKEWB_HOLDS[index % SKEWB_HOLDS.length]} ${makeScramble()
    .map(({ id }) => id)
    .join(" ")}`.trim();

const COUNT = 40;
const SCRAMBLES = Array.from({ length: COUNT }, (_, index) => scramble(index));

const read = (moves) => readSkewbStickers(makeCube(moves));

const getSide = (stickers, side) =>
  getSkewbSpots(side)
    .map((spot) => stickers[spot])
    .join("");

const change = (stickers, changes) =>
  stickers.map((colour, spot) => changes[spot] ?? colour);

const swap = (stickers, one, other) =>
  change(stickers, { [one]: stickers[other], [other]: stickers[one] });

describe("the stickers of a real Skewb", () => {
  it("are read side after side, as they are seen", () => {
    const solved = read("");
    SKEWB_SIDES.forEach((side) =>
      expect(getSide(solved, side)).toBe(side.repeat(5))
    );
    // R turns around the corner below at the right: the front only loses the corner
    // there, and the upper corner beside it stays.
    const turned = read("R");
    expect(getSide(turned, "F").slice(0, 4)).toBe("FFFF");
    expect(getSide(turned, "F")[4]).not.toBe("F");
    // Only the upper left corner of the right side stays, as it points at you.
    expect(getSide(turned, "R")[0]).toBe("R");
    expect(getSide(turned, "R").slice(1)).not.toContain("R");
    expect(getSide(turned, "U")).toMatch(/^U[^U]UUU$/);
  });

  it("have no problem on any scrambled one", () => {
    SCRAMBLES.forEach((moves) =>
      expect(findSkewbProblem(read(moves)), moves).toBeNull()
    );
  });

  it("lead back to the same Skewb, held in the same way", () => {
    SCRAMBLES.forEach((moves) => {
      const stickers = read(moves);
      const setup = findSkewbSetup(stickers);
      expect(viewStickers(makeCube(setup)), moves).toEqual(
        viewStickers(makeCube(moves))
      );
    });
    expect(findSkewbSetup(read(""))).toBe("");
    expect(findSkewbSetup(read("x"))).toBe("x");
  });
});

describe("a real Skewb that somebody solved in part", () => {
  const expectSame = (moves) => {
    const setup = findSkewbSetup(read(moves));
    expect(viewStickers(makeCube(setup)), moves).toEqual(
      viewStickers(makeCube(moves))
    );
  };

  it("is found after each part, however it is held", () => {
    SCRAMBLES.slice(0, 24).forEach((moves, index) => {
      const parts = solveSkewb(makeCube(moves)).map((part) => part.moves);
      const numDone = index % (parts.length + 1);
      const hold = SKEWB_HOLDS[index % SKEWB_HOLDS.length];
      expectSame([moves, ...parts.slice(0, numDone), hold].join(" "));
    });
  });

  it("is found if the white side was already right by chance", () => {
    // This one was searched forever.
    expectSame(
      "x y2 B' R U' R B U R' B R' B' L' R U R B' U L B L' U' R' L R' B R"
    );
  });
});

describe("what can be wrong with a real Skewb", () => {
  const [moves] = SCRAMBLES;
  const stickers = read(moves);

  it("names colours that are missing or there too often", () => {
    expect(findSkewbProblem(makeEmptySkewb()).id).toBe("empty");
    const spot = stickers.findIndex((colour) => colour !== "U");
    expect(findSkewbProblem(change(stickers, { [spot]: "U" }))).toMatchObject({
      id: "tooMany",
      colour: "U",
      count: 6,
      needed: 5,
    });
  });

  it("marks a corner that does not exist", () => {
    const solved = read("");
    // White on a corner that has yellow already.
    const [top] = getSkewbSpots("U");
    const [below] = getSkewbSpots("D");
    const front = getSkewbSpots("F")[0];
    const wrong = swap(swap(solved, top, below), front, below);
    const problem = findSkewbProblem(wrong);
    expect(problem.id).toBe("noSuchPiece");
    expect(problem.spots.length % 3).toBe(0);
    expect(problem.spots).toContain(top);
  });

  it("notices a corner that somebody twisted by hand", () => {
    const [first, second, , third, fourth] = getSkewbSpots("U");
    const corners = [
      [first, getSkewbSpots("L")[0], getSkewbSpots("B")[1]],
      [second, getSkewbSpots("B")[0], getSkewbSpots("R")[1]],
      [third, getSkewbSpots("F")[0], getSkewbSpots("L")[1]],
      [fourth, getSkewbSpots("R")[0], getSkewbSpots("F")[1]],
    ];
    corners.forEach(([one, two, three]) => {
      const twisted = change(stickers, {
        [one]: stickers[two],
        [two]: stickers[three],
        [three]: stickers[one],
      });
      const problem = findSkewbProblem(twisted);
      expect(problem.id).toBe("twistedCorner");
      // Only the four that stay among themselves, with this one.
      expect(problem.spots).toHaveLength(4 * 3);
      [one, two, three].forEach((spot) =>
        expect(problem.spots).toContain(spot)
      );
    });
  });

  it("notices pieces that changed places", () => {
    const [front, right] = ["F", "R"].map((side) => getSkewbSpots(side)[2]);
    expect(findSkewbProblem(swap(read("R L"), front, right)).id).toBe(
      "swappedPieces"
    );
  });

  it("knows when other colours are opposite each other", () => {
    const names = { U: "U", D: "B", F: "F", B: "D", R: "R", L: "L" };
    const other = stickers.map((colour) => names[colour]);
    expect(findSkewbProblem(other).id).toBe("otherColours");
    // Like in the mirror.
    const mirrored = stickers.map(
      (colour) => ({ R: "L", L: "R" })[colour] ?? colour
    );
    expect(findSkewbProblem(mirrored).id).toBe("otherColours");
  });
});

describe("sides that were typed in another way", () => {
  const turn = (stickers, side, times) =>
    times === 0
      ? stickers
      : turn(turnSkewbSide(stickers, side), side, times - 1);

  it("turns one side clockwise", () => {
    const numbers = Array.from({ length: 30 }, (_, spot) => spot);
    expect(turnSkewbSide(numbers, "F").slice(0, 6)).toEqual([3, 0, 2, 4, 1, 5]);
    expect(turn(numbers, "D", 4)).toEqual(numbers);
  });

  it("turns them back", () => {
    let numFound = 0;
    SCRAMBLES.forEach((moves, index) => {
      const stickers = read(moves);
      const wrong = turn(turn(stickers, "U", 1 + (index % 3)), "B", 2);
      const together = putSkewbTogether(wrong);
      if (!together) return;
      numFound++;
      expect(together.isMoved).toBe(false);
      expect(together.sides.sort()).toEqual(["B", "U"]);
      expect(together.stickers).toEqual(stickers);
    });
    // About 93 of 100, but now and then a few less.
    expect(numFound).toBeGreaterThan(COUNT * 0.6);
  });

  it("puts them in order", () => {
    let numFound = 0;
    SCRAMBLES.slice(0, 20).forEach((moves) => {
      const stickers = read(moves);
      const sides = SKEWB_SIDES.map((side) =>
        getSkewbSpots(side).map((spot) => stickers[spot])
      );
      // The back before the right side, and the bottom before the top.
      const wrong = [0, 2, 1, 3, 5, 4].flatMap((index) => sides[index]);
      const together = putSkewbTogether(wrong);
      if (!together) return;
      numFound++;
      expect(findSkewbProblem(together.stickers)).toBeNull();
      if (together.isMoved) expect(together.stickers).toEqual(stickers);
    });
    expect(numFound).toBeGreaterThan(10);
  });

  it("does not guess", () => {
    expect(putSkewbTogether(makeEmptySkewb())).toBeNull();
    expect(putSkewbTogether(Array(30).fill("U"))).toBeNull();
  });
});
