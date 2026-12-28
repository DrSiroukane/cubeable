// The colours of a real Skewb, as somebody typed them in. There are 30 stickers, side
// after side. The colours have the same letters as on a cube: yellow is U, green F.
import { sortLetters, viewStickers } from "../../solvers/stages.js";
import {
  SKEWB_HOLDS,
  invertAlgorithm,
  makeCube,
  markAsSkewb,
} from "./skewbMoves.js";
import { readSkewbPosition } from "./skewbSearch.js";
import { solveSkewbView } from "./skewbSolver.js";

// Around the Skewb first, always turning it to the left, and then the top and the bottom.
export const SKEWB_SIDES = [..."FRBLUD"];
export const SKEWB_COLOURS = [..."UDFBRL"];

const OPPOSITES = { U: "D", D: "U", F: "B", B: "F", R: "L", L: "R" };
const AXES = { R: 0, L: 0, U: 1, D: 1, F: 2, B: 2 };

// The sides that are above and on the right of each side when it faces you.
const AROUND = { F: "UR", R: "UB", B: "UL", L: "UF", U: "BR", D: "FR" };

// The stickers of a side in the order in which people read them.
const NUM_OF_SIDE = 5;
const MIDDLE = 2;

const getFacesAt = (side, place) => {
  if (place === MIDDLE) return [side];
  const [above, right] = AROUND[side];
  return [
    side,
    place < MIDDLE ? above : OPPOSITES[above],
    [0, 3].includes(place) ? OPPOSITES[right] : right,
  ];
};

export const getSkewbSpots = (side) =>
  Array.from(
    { length: NUM_OF_SIDE },
    (_, place) => SKEWB_SIDES.indexOf(side) * NUM_OF_SIDE + place
  );

export const getSideOfSkewbSpot = (spot) =>
  SKEWB_SIDES[Math.floor(spot / NUM_OF_SIDE)];

export const getPlaceOnSkewbSide = (spot) => spot % NUM_OF_SIDE;

const getKey = (faces) => [...faces].sort().join("");

// Each place for a piece: { faces, spots: { [face]: spot } }.
const PLACES = new Map();
SKEWB_SIDES.forEach((side) =>
  getSkewbSpots(side).forEach((spot, place) => {
    const faces = getFacesAt(side, place);
    const key = getKey(faces);
    if (!PLACES.has(key)) PLACES.set(key, { faces, spots: {} });
    PLACES.get(key).spots[side] = spot;
  })
);
const ALL_PLACES = [...PLACES.values()];
const CORNERS = ALL_PLACES.filter(({ faces }) => faces.length === 3);
const CENTRES = ALL_PLACES.filter(({ faces }) => faces.length === 1);

export const makeEmptySkewb = () =>
  Array(SKEWB_SIDES.length * NUM_OF_SIDE).fill(null);

export const NUM_OF_SKEWB_COLOUR = NUM_OF_SIDE;

const countColour = (stickers, colour) =>
  stickers.filter((one) => one === colour).length;

const readPiece = (stickers, { spots }) =>
  Object.entries(spots).map(([face, spot]) => [stickers[spot], face]);

const isEven = (order) =>
  order.reduce(
    (sum, one, index) =>
      sum + order.slice(index + 1).filter((other) => other < one).length,
    0
  ) %
    2 ===
  0;

// Whether three letters go round clockwise, for a corner that is seen from outside. Each
// letter on the far side of its axis turns that round.
const goesRound = (letters) =>
  isEven(letters.map((letter) => AXES[letter])) ===
  (letters.filter((letter) => "DLB".includes(letter)).length % 2 === 0);

const isRealCorner = (piece) => {
  const colours = piece.map(([colour]) => colour);
  return (
    new Set(colours.map((colour) => AXES[colour])).size === 3 &&
    goesRound(colours) === goesRound(piece.map(([, face]) => face))
  );
};

const makeProblem = (id, places) => ({
  id,
  spots: places.flatMap(({ spots }) => Object.values(spots)),
});

const findTwice = (stickers, places) => {
  const seen = new Map();
  for (const place of places) {
    const key = getKey(readPiece(stickers, place).map(([colour]) => colour));
    if (seen.has(key)) return makeProblem("twice", [seen.get(key), place]);
    seen.set(key, place);
  }
  return null;
};

// The same as viewStickers gives for a Skewb of the app.
const makeView = (stickers) =>
  markAsSkewb(
    Object.fromEntries(
      ALL_PLACES.map((place) => {
        const piece = readPiece(stickers, place);
        return [
          sortLetters(piece.map(([colour]) => colour)),
          Object.fromEntries(piece),
        ];
      })
    )
  );

const isPossible = (stickers) => readSkewbPosition(makeView(stickers)) !== null;

const twist = (stickers, { spots }) => {
  const [one, two, three] = Object.values(spots);
  const twisted = [...stickers];
  twisted[one] = stickers[two];
  twisted[two] = stickers[three];
  twisted[three] = stickers[one];
  return twisted;
};

// Whether the corners are all there, but with other colours opposite of each other than
// on the Skewb of the app.
const hasOtherColours = (stickers) => {
  const pieces = CORNERS.map((place) =>
    readPiece(stickers, place).map(([colour]) => colour)
  );
  const areTogether = (one, other) =>
    pieces.some((piece) => piece.includes(one) && piece.includes(other));
  return (
    new Set(pieces.map(getKey)).size === CORNERS.length &&
    pieces.every((piece) => new Set(piece).size === 3) &&
    SKEWB_COLOURS.every(
      (colour) =>
        SKEWB_COLOURS.filter(
          (other) => other !== colour && !areTogether(colour, other)
        ).length === 1
    )
  );
};

// What is wrong first, or null: { id, spots, colour, count, needed }. The spots are the
// stickers to look at again.
export const findSkewbProblem = (stickers) => {
  const empty = stickers.flatMap((one, spot) => (one ? [] : [spot]));
  if (empty.length > 0) return { id: "empty", spots: empty };
  for (const colour of SKEWB_COLOURS) {
    const count = countColour(stickers, colour);
    if (count > NUM_OF_SIDE) {
      return { id: "tooMany", spots: [], colour, count, needed: NUM_OF_SIDE };
    }
  }
  const impossible = CORNERS.filter(
    (place) => !isRealCorner(readPiece(stickers, place))
  );
  if (impossible.length > 0) {
    return hasOtherColours(stickers)
      ? { id: "otherColours", spots: [] }
      : makeProblem("noSuchPiece", impossible);
  }
  const twice = findTwice(stickers, CORNERS) ?? findTwice(stickers, CENTRES);
  if (twice) return twice;
  if (isPossible(stickers)) return null;
  // Every piece is there, but the Skewb was put together in a way that no turn can reach.
  // Four corners that are not next to each other stay among themselves. So if one of them
  // is twisted, only these four can put it right.
  const twisted = CORNERS.filter((corner) => {
    const once = twist(stickers, corner);
    return [once, twist(once, corner)].some(isPossible);
  });
  return twisted.length > 0
    ? makeProblem("twistedCorner", twisted)
    : { id: "swappedPieces", spots: [] };
};

const isSameView = (one, other) =>
  Object.entries(one).every(([name, sides]) =>
    Object.entries(sides).every(
      ([letter, face]) => other[name][letter] === face
    )
  );

// The moves that scramble a solved Skewb like this one, held in the same way: the way back
// from its solution.
export const findSkewbSetup = (stickers) => {
  const view = makeView(stickers);
  const solution = solveSkewbView(view)
    .map(({ moves }) => moves)
    .join(" ");
  const back = invertAlgorithm(solution);
  const setup = SKEWB_HOLDS.map((hold) => `${hold} ${back}`.trim()).find(
    (one) => isSameView(view, viewStickers(makeCube(one)))
  );
  if (setup === undefined) throw new Error("Cannot find this Skewb");
  return setup;
};

// The stickers of a Skewb of the app, in the order of this file.
export const readSkewbStickers = (skewb) => {
  const stickers = makeEmptySkewb();
  Object.values(viewStickers(skewb)).forEach((sides) => {
    const { spots } = PLACES.get(getKey(Object.values(sides)));
    Object.entries(sides).forEach(([colour, face]) => {
      stickers[spots[face]] = colour;
    });
  });
  return stickers;
};

// Where the stickers of these pieces are.
export const findSkewbSpots = (skewb, names) => {
  const view = viewStickers(skewb);
  return names.flatMap((name) => {
    const faces = Object.values(view[name]);
    const { spots } = PLACES.get(getKey(faces));
    return faces.map((face) => spots[face]);
  });
};

// Where each sticker of a side comes from if the side is turned clockwise once.
const TURNED_PLACES = [3, 0, 2, 4, 1];
const TIMES = [0, 1, 2, 3];

const turnColours = (colours, times = 1) =>
  times === 0
    ? colours
    : turnColours(
        TURNED_PLACES.map((place) => colours[place]),
        times - 1
      );

const splitSides = (stickers) =>
  SKEWB_SIDES.map((side) => getSkewbSpots(side).map((spot) => stickers[spot]));

export const turnSkewbSide = (stickers, side) =>
  splitSides(stickers).flatMap((colours, index) =>
    SKEWB_SIDES[index] === side ? turnColours(colours) : colours
  );

// Whether all the corners exist that have their three colours already.
const fits = (stickers) =>
  CORNERS.every((place) => {
    const piece = readPiece(stickers, place);
    return piece.some(([colour]) => !colour) || isRealCorner(piece);
  });

// Every way to put the sides together so that it is a Skewb: { stickers, from, turns }.
// Each side meets the ones before it, so that a wrong one is noticed early.
const PUT_ORDER = [..."FRUDLB"].map((side) => SKEWB_SIDES.indexOf(side));

const findWays = (stickers, canMove) => {
  const sides = splitSides(stickers).map((colours) =>
    TIMES.map((times) => turnColours(colours, times))
  );
  const placed = splitSides(makeEmptySkewb());
  const from = [];
  const turns = [];
  const ways = [];
  const place = (depth) => {
    if (depth === PUT_ORDER.length) {
      const put = placed.flat();
      if (!findSkewbProblem(put)) {
        ways.push({ stickers: put, from: [...from], turns: [...turns] });
      }
      return;
    }
    const index = PUT_ORDER[depth];
    const empty = placed[index];
    // The first one stays, as anything else would be the same Skewb, held in another way.
    const choices = canMove && depth > 0 ? PUT_ORDER.slice(1) : [index];
    for (const side of choices) {
      if (from.includes(side)) continue;
      from[index] = side;
      for (const times of canMove && depth === 0 ? [0] : TIMES) {
        placed[index] = sides[side][times];
        turns[index] = times;
        if (fits(placed.flat())) place(depth + 1);
      }
      delete from[index];
    }
    placed[index] = empty;
  };
  place(0);
  return ways;
};

// With more than one way, only the user can tell.
const findOnly = (ways) => (ways.length === 1 ? ways[0] : null);

// If the user held some sides in another way than the app asked for, or typed them in
// another order: { stickers, sides, isMoved }, or null if nobody can tell. The sides are
// those that were only turned.
export const putSkewbTogether = (stickers) => {
  if (stickers.includes(null)) return null;
  const turned = findWays(stickers, false);
  const only = findOnly(turned);
  if (only) {
    return {
      stickers: only.stickers,
      sides: SKEWB_SIDES.filter((_, index) => only.turns[index] > 0),
      isMoved: false,
    };
  }
  if (turned.length > 0) return null;
  const moved = findOnly(findWays(stickers, true));
  return moved && { stickers: moved.stickers, sides: [], isMoved: true };
};
