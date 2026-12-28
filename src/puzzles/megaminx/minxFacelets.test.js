import { describe, expect, it } from "vitest";
import {
  MINX_COLOURS,
  MINX_SIDES_TO_TYPE,
  findEarlyMinxProblem,
  findMinxProblem,
  findMinxSetup,
  findMinxSpots,
  findSpotOfPlace,
  getMinxSpots,
  isCentreSpot,
  makeEmptyMinx,
  readHeldMinxStickers,
  readMinxStickers,
  turnMinxSide,
} from "./minxFacelets.js";
import { drawInSpace, drawOpen, drawTop } from "./minxDrawing.js";
import { formatMove, makeCube, makeScramble } from "./minxMoves.js";
import { solveMegaminx } from "./minxSolver.js";

const scramble = () => makeScramble().map(formatMove).join(" ");
const read = (moves) => readMinxStickers(makeCube(moves));

const change = (stickers, changes) =>
  stickers.map((colour, spot) => changes[spot] ?? colour);

// Each one gets the colour of the next one.
const goRound = (stickers, spots) =>
  change(
    stickers,
    Object.fromEntries(
      spots.map((spot, index) => [
        spot,
        stickers[spots[(index + 1) % spots.length]],
      ])
    )
  );

const spotsOf = (...places) =>
  places.map((place) => findSpotOfPlace([...place]));

describe("the stickers of a real Megaminx", () => {
  it("are read side after side, eleven for each", () => {
    const solved = read("");
    expect(solved).toHaveLength(132);
    MINX_SIDES_TO_TYPE.forEach((side, index) => {
      const colours = getMinxSpots(side).map((spot) => solved[spot]);
      expect(new Set(colours)).toEqual(new Set([MINX_COLOURS[index]]));
      expect(colours).toHaveLength(11);
    });
    expect(new Set(MINX_COLOURS).size).toBe(12);
  });

  it("have centres that nobody has to type in", () => {
    const empty = makeEmptyMinx();
    const typed = empty.flatMap((one, spot) => (one ? [spot] : []));
    expect(typed).toHaveLength(12);
    expect(typed.every(isCentreSpot)).toBe(true);
  });

  it("lead back to the same Megaminx, also if a part is done", () => {
    for (let count = 0; count < 5; count++) {
      const moves = scramble();
      const parts = solveMegaminx(makeCube(moves)).map((part) => part.moves);
      const numDone = Math.floor((count * parts.length) / 4);
      const stickers = read([moves, ...parts.slice(0, numDone)].join(" "));
      expect(findMinxProblem(stickers), moves).toBeNull();
      expect(read(findMinxSetup(stickers)), moves).toEqual(stickers);
    }
  }, 30_000);

  it("are the same however it is held, but not for a picture of it", () => {
    const moves = scramble();
    expect(read(`${moves} x y2`)).toEqual(read(moves));
    expect(readHeldMinxStickers(makeCube(`${moves} x y2`))).not.toEqual(
      readHeldMinxStickers(makeCube(moves))
    );
  });

  it("are found where a piece is now", () => {
    const [spot] = findMinxSpots(makeCube("U"), ["UF:F"]);
    expect(spot).toBe(findSpotOfPlace(["L", "U"]));
    expect(findMinxSpots(makeCube(""), ["URF"])).toHaveLength(3);
  });

  it("turn with their side", () => {
    // A scramble would turn the centres too.
    const moves = "R U F' DR L2 BR U2' DL";
    const stickers = read(moves);
    const turned = turnMinxSide(stickers, "F");
    const spots = getMinxSpots("F");
    // Only the side itself turns, and not what is around it.
    expect(spots.map((spot) => turned[spot])).toEqual(
      spots.map((spot) => read(`${moves} F`)[spot])
    );
    const others = stickers.filter((_, spot) => !spots.includes(spot));
    expect(turned.filter((_, spot) => !spots.includes(spot))).toEqual(others);
    const fiveTimes = Array(5).fill("F").reduce(turnMinxSide, stickers);
    expect(fiveTimes).toEqual(stickers);
  });
});

describe("what can be wrong with a real Megaminx", () => {
  const stickers = read(scramble());

  it("names what is missing, or there too often", () => {
    expect(findMinxProblem(makeEmptyMinx())).toMatchObject({ id: "empty" });
    expect(findEarlyMinxProblem(makeEmptyMinx())).toBeNull();
    const [grey] = MINX_COLOURS;
    const free = getMinxSpots("F").filter((spot) => !isCentreSpot(spot));
    const many = change(
      makeEmptyMinx(),
      Object.fromEntries(
        [...free, ...getMinxSpots("K").filter((spot) => !isCentreSpot(spot))]
          .slice(0, 11)
          .map((spot) => [spot, grey])
      )
    );
    expect(findEarlyMinxProblem(many)).toMatchObject({
      id: "tooMany",
      colour: grey,
      count: 12,
      needed: 11,
    });
  });

  it("marks a piece that does not exist, before the end", () => {
    const [top, front] = spotsOf("UF", "FU");
    const [grey, , , , , , , , , , , white] = MINX_COLOURS;
    const wrong = change(makeEmptyMinx(), { [top]: grey, [front]: white });
    const problem = findEarlyMinxProblem(wrong);
    expect(problem.id).toBe("noSuchPiece");
    expect(problem.spots.sort()).toEqual([top, front].sort());
  });

  it("marks a corner that is a mirror image", () => {
    const [one, other] = spotsOf("URF", "RUF");
    const wrong = goRound(read(""), [one, other]);
    expect(findEarlyMinxProblem(wrong).id).toBe("noSuchPiece");
  });

  it("marks two pieces that are the same", () => {
    const solved = read("");
    const [from1, from2, to1, to2] = spotsOf("UF", "FU", "UR", "RU");
    const twice = change(makeEmptyMinx(), {
      [from1]: solved[from1],
      [from2]: solved[from2],
      [to1]: solved[from1],
      [to2]: solved[from2],
    });
    const problem = findEarlyMinxProblem(twice);
    expect(problem.id).toBe("twice");
    expect(problem.spots).toHaveLength(4);
  });

  it("notices what no turn can do", () => {
    expect(
      findMinxProblem(goRound(stickers, spotsOf("UF", "FU")))
    ).toMatchObject({ id: "flippedEdge" });
    const corner = spotsOf("URF", "RUF", "FUR");
    expect(findMinxProblem(goRound(stickers, corner))).toMatchObject({
      id: "twistedCorner",
    });
    const swapped = goRound(
      goRound(stickers, spotsOf("UF", "UR")),
      spotsOf("FU", "RU")
    );
    expect(findMinxProblem(swapped)).toMatchObject({ id: "swappedPieces" });
  });
});

describe("the drawn Megaminx", () => {
  it("has every sticker once if it is open", () => {
    const places = Object.values(drawOpen(0.05)).flatMap(({ stickers }) =>
      stickers.map(({ place }) => findSpotOfPlace(place))
    );
    expect(places).toHaveLength(132);
    expect(new Set(places).size).toBe(132);
    expect(places).not.toContain(undefined);
  });

  it("shows whole sides from everywhere", () => {
    for (const look of ["above", "side", "front", "below"]) {
      const sides = Object.entries(drawInSpace(0.07, look));
      expect(sides.length).toBeGreaterThanOrEqual(5);
      for (const [, { stickers }] of sides) expect(stickers).toHaveLength(11);
    }
    // The top, and three stickers of each side around it.
    const top = Object.values(drawTop(0.07)).flatMap((one) => one.stickers);
    expect(top).toHaveLength(11 + 5 * 3);
  });
});
