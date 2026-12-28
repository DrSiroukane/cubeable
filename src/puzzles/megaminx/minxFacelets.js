// The colours of a real Megaminx, as somebody typed them in. There are 132 stickers, side
// after side. The centres never move, so their colours are there from the start, and they
// say which side is meant. See minxColours.js for the names of the colours.
import { drawUprightSide } from "./minxDrawing.js";
import {
  MINX_CORNERS,
  MINX_EDGES,
  MINX_HOLDS,
  getMinxFaces,
  getSolvedMinx,
  invertAlgorithm,
  makeCube,
  nameAfterMinxCentres,
  sortSides,
  viewMinx,
} from "./minxMoves.js";
import { getMinxColour, getLetterOfColour } from "./minxColours.js";
import { solveMegaminx } from "./minxSolver.js";
import { NEIGHBOURS, NUM_TURNS, getMatrix, turnSide } from "./minxTurns.js";

// The upper sides first, always turning it to the left, then the lower ones. That is less
// turning over than anything else.
export const MINX_SIDES_TO_TYPE = [..."UFRCGLHKBNJD"];
export const MINX_COLOURS = MINX_SIDES_TO_TYPE.map(getMinxColour);

const NUM_OF_SIDE = 11;
export const NUM_OF_MINX_COLOUR = NUM_OF_SIDE;

// The stickers of a side in the order in which people read them.
const isBefore = ({ middle: [x, y] }, { middle: [otherX, otherY] }) =>
  Math.abs(y - otherY) > 0.05 ? y - otherY : x - otherX;

const PLACES_OF_SIDES = Object.fromEntries(
  MINX_SIDES_TO_TYPE.map((side) => [
    side,
    drawUprightSide(side, 0)
      .stickers.sort(isBefore)
      .map(({ place }) => place),
  ])
);

export const getMinxSpots = (side) =>
  Array.from(
    { length: NUM_OF_SIDE },
    (_, place) => MINX_SIDES_TO_TYPE.indexOf(side) * NUM_OF_SIDE + place
  );

export const getSideOfMinxSpot = (spot) =>
  MINX_SIDES_TO_TYPE[Math.floor(spot / NUM_OF_SIDE)];

const getPlaceOfSpot = (spot) =>
  PLACES_OF_SIDES[getSideOfMinxSpot(spot)][spot % NUM_OF_SIDE];

// Where a sticker is in a drawing, by the sides that meet there.
const writePlace = ([side, ...others]) => `${side}:${sortSides(others)}`;

export const getKeyOfSpot = (spot) => writePlace(getPlaceOfSpot(spot));

// { [key of a spot]: sticker } for a side of minxDrawing.js.
export const indexStickers = ({ stickers, ...side }) => ({
  ...side,
  stickers: Object.fromEntries(
    stickers.map((sticker) => [writePlace(sticker.place), sticker])
  ),
});

const SPOTS = MINX_SIDES_TO_TYPE.flatMap(getMinxSpots);
const SPOTS_BY_KEY = new Map(SPOTS.map((spot) => [getKeyOfSpot(spot), spot]));

export const findSpotOfPlace = (place) => SPOTS_BY_KEY.get(writePlace(place));

const findSpot = (side, faces) =>
  SPOTS_BY_KEY.get(writePlace([side, ...faces.filter((one) => one !== side)]));

// Each place for a piece: { name, spots: { [side]: spot } }.
const makePlace = (name) => ({
  name,
  spots: Object.fromEntries(
    [...name].map((side) => [side, findSpot(side, [...name])])
  ),
});
const EDGES = MINX_EDGES.map(makePlace);
const CORNERS = MINX_CORNERS.map(makePlace);
const ALL_PLACES = [...EDGES, ...CORNERS];

export const isCentreSpot = (spot) => getPlaceOfSpot(spot).length === 1;

export const makeEmptyMinx = () =>
  SPOTS.map((spot) =>
    isCentreSpot(spot) ? getMinxColour(getSideOfMinxSpot(spot)) : null
  );

const readPiece = (stickers, { spots }) =>
  Object.entries(spots).map(([side, spot]) => [
    getLetterOfColour(stickers[spot]),
    side,
  ]);

// The way a solved piece has to be turned to look like this one, or undefined if there is
// no such piece.
const findTurn = (piece) =>
  Array.from({ length: NUM_TURNS }, (_, turn) => turn).find((turn) =>
    piece.every(([letter, side]) => turnSide(turn, letter) === side)
  );

const SOLVED = getSolvedMinx();
const IDS = new Map(
  SOLVED.map(({ id, faces }) => [sortSides(Object.keys(faces)), id])
);

const NAMES = new Set([...MINX_EDGES, ...MINX_CORNERS]);

const isRealPiece = (piece) =>
  NAMES.has(sortSides(piece.map(([letter]) => letter))) &&
  findTurn(piece) !== undefined;

const isTyped = (piece) => piece.every(([letter]) => letter);

const makeProblem = (id, places) => ({
  id,
  spots: places.flatMap(({ spots }) => Object.values(spots)),
});

const findTwice = (stickers, places) => {
  const seen = new Map();
  for (const place of places) {
    const piece = readPiece(stickers, place);
    if (!isTyped(piece)) continue;
    const name = sortSides(piece.map(([letter]) => letter));
    if (seen.has(name)) return makeProblem("twice", [seen.get(name), place]);
    seen.set(name, place);
  }
  return null;
};

const findTooMany = (stickers) => {
  for (const colour of MINX_COLOURS) {
    const count = stickers.filter((one) => one === colour).length;
    if (count > NUM_OF_SIDE) {
      return { id: "tooMany", spots: [], colour, count, needed: NUM_OF_SIDE };
    }
  }
  return null;
};

// What is wrong already, before everything is typed in: { id, spots, ... } or null. With so
// many stickers, nobody wants to know that only at the end.
export const findEarlyMinxProblem = (stickers) => {
  const impossible = ALL_PLACES.filter((place) => {
    const piece = readPiece(stickers, place);
    return isTyped(piece) && !isRealPiece(piece);
  });
  if (impossible.length > 0) return makeProblem("noSuchPiece", impossible);
  return findTooMany(stickers) ?? findTwice(stickers, ALL_PLACES);
};

const isEven = (order) =>
  order.reduce(
    (sum, one, index) =>
      sum + order.slice(index + 1).filter((other) => other < one).length,
    0
  ) %
    2 ===
  0;

const readOrder = (stickers, places) =>
  places.map((place) => {
    const name = sortSides(
      readPiece(stickers, place).map(([letter]) => letter)
    );
    return places.findIndex((other) => other.name === name);
  });

// Each piece has one side that counts. Turning a side never changes how far these are from
// where they should be, all together: by pairs for the edges, and by threes for the corners.
const countTwists = (stickers, places) =>
  places.reduce((sum, place) => {
    const around = getSidesAround(place.name);
    const piece = readPiece(stickers, place);
    const name = sortSides(piece.map(([letter]) => letter));
    const [mainSide] = getSidesAround(name);
    const [, side] = piece.find(([letter]) => letter === mainSide);
    return sum + around.indexOf(side);
  }, 0);

// The letters of a piece clockwise, seen from outside, beginning with the first one.
const getSidesAround = (name) => {
  const [first, second, third] = name;
  if (!third) return [first, second];
  const ring = NEIGHBOURS[first];
  const next = ring[(ring.indexOf(second) + 1) % ring.length];
  return next === third ? [first, second, third] : [first, third, second];
};

// What is wrong first, or null: { id, spots, colour, count, needed }. The spots are the
// stickers to look at again.
export const findMinxProblem = (stickers) => {
  const empty = stickers.flatMap((one, spot) => (one ? [] : [spot]));
  if (empty.length > 0) return { id: "empty", spots: empty };
  const early = findEarlyMinxProblem(stickers);
  if (early) return early;
  // Every piece is there, but the Megaminx was put together in a way that no turn can reach.
  if (countTwists(stickers, EDGES) % 2) return { id: "flippedEdge", spots: [] };
  if (countTwists(stickers, CORNERS) % 3) {
    return { id: "twistedCorner", spots: [] };
  }
  return [EDGES, CORNERS].every((places) => isEven(readOrder(stickers, places)))
    ? null
    : { id: "swappedPieces", spots: [] };
};

// The Megaminx of the app that looks like this, held with white below and light green in
// front.
const makeMinx = (stickers) => {
  const turns = new Map(
    ALL_PLACES.map((place) => {
      const piece = readPiece(stickers, place);
      return [
        IDS.get(sortSides(piece.map(([letter]) => letter))),
        findTurn(piece),
      ];
    })
  );
  return SOLVED.map((piece) => {
    const turn = turns.get(piece.id) ?? 0;
    return { ...piece, turn, accTransform3: getMatrix(turn) };
  });
};

const areSame = (minx, other) =>
  minx.every((piece) => {
    const [faces, otherFaces] = [piece, other[piece.id]].map(getMinxFaces);
    return Object.keys(faces).every((side) => faces[side] === otherFaces[side]);
  });

// The moves that scramble a solved Megaminx like this one: the way back from its solution.
export const findMinxSetup = (stickers) => {
  const minx = makeMinx(stickers);
  const solution = solveMegaminx(minx)
    .map(({ moves }) => moves)
    .join(" ");
  const back = invertAlgorithm(solution);
  const setup = MINX_HOLDS.map((hold) => `${hold} ${back}`.trim()).find((one) =>
    areSame(minx, makeCube(one))
  );
  if (setup === undefined) throw new Error("Cannot find this Megaminx");
  return setup;
};

const readView = (view) => {
  const stickers = makeEmptyMinx();
  Object.values(view).forEach((faces) => {
    const sides = Object.values(faces);
    Object.entries(faces).forEach(([letter, side]) => {
      stickers[findSpot(side, sides)] = getMinxColour(letter);
    });
  });
  return stickers;
};

// The stickers of a Megaminx of the app, in the order of this file, however it is held.
export const readMinxStickers = (minx) =>
  readView(nameAfterMinxCentres(viewMinx(minx)));

// The same, but as it is held now: { [side]: ... } are the sides of the room, and the
// centres are not where they belong.
export const readHeldMinxStickers = (minx) => readView(viewMinx(minx));

// Where the stickers of these pieces are now. "UF:U" is only one of them.
export const findMinxSpots = (minx, entries) => {
  const view = viewMinx(minx);
  return entries.flatMap((entry) => {
    const [name, letters = name] = entry.split(":");
    const sides = Object.values(view[name]);
    return [...letters].map((letter) => findSpot(view[name][letter], sides));
  });
};

// One side, turned clockwise once, for who held it in another way.
export const turnMinxSide = (stickers, side) => {
  const around = NEIGHBOURS[side];
  const turned = [...stickers];
  getMinxSpots(side).forEach((spot) => {
    const [, ...others] = getPlaceOfSpot(spot);
    const goal = others.map((one) => around[(around.indexOf(one) + 1) % 5]);
    turned[findSpot(side, goal)] = stickers[spot];
  });
  return turned;
};
