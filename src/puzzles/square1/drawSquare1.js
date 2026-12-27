// The two layers of a Square-1 as flat pictures: the upper one from above, with the front
// below, and the lower one like you see it when you tip the puzzle back, with the front above.
// So a turn clockwise goes clockwise in both of them.
//
// The shapes are lists of points, with the middle of the layer at 0. The square is 2 wide.
import { parseSticker } from "../../solvers/stages.js";
import { UNITS, getAngle } from "./square1Moves.js";

// How far the colours of the sides stand out.
const SIDE_START = 1.05;
const SIDE_END = 1.3;
// Between two pieces.
const GAP = 0.035;

const FIRST_CUT = -0.5;

const VIEWS = { U: 1, D: -1 };

const getDirection = (unit, layer) => {
  const angle = getAngle(unit);
  return [Math.sin(angle), VIEWS[layer] * Math.cos(angle)];
};

const scale = (point, factor) => point.map((value) => value * factor);

// Where the line between two units leaves the square of a solved layer.
const LONGEST = Math.SQRT2;
const EDGE_OF_LINE = 1 / Math.cos(Math.PI / UNITS);

const toPoint = (unit, layer, length) =>
  scale(getDirection(unit, layer), length);

const write = (points) =>
  points
    .map((point) => point.map((value) => value.toFixed(3)).join())
    .join(" ");

const getMiddle = (points) =>
  [0, 1].map(
    (axis) =>
      points.reduce((sum, point) => sum + point[axis], 0) / points.length
  );

// A little smaller, so that there is a gap around it.
const shrink = (points) => {
  const middle = getMiddle(points);
  return points.map((point) => {
    const away = point.map((value, axis) => value - middle[axis]);
    const length = Math.hypot(...away);
    return point.map(
      (value, axis) => value - (away[axis] / length) * GAP * 1.5
    );
  });
};

// The colours of the sides of a piece from left to right, as it is at home seen from outside.
const SIDES_AT_HOME = {
  LF: "LF",
  RF: "FR",
  RB: "RB",
  LB: "BL",
};

const getSides = (name, layer) => {
  const sides = name.slice(1);
  if (sides.length === 1) return [sides];
  const letters = [...SIDES_AT_HOME[sides]];
  // Turned over, they are the other way round.
  return layer === name[0] ? letters : letters.reverse();
};

export const drawPiece = ({ name, layer, start }) => {
  const isCorner = name.length === 3;
  const width = isCorner ? 2 : 1;
  const first = start + FIRST_CUT;
  const outline = [
    toPoint(first, layer, EDGE_OF_LINE),
    ...(isCorner ? [toPoint(first + 1, layer, LONGEST)] : []),
    toPoint(first + width, layer, EDGE_OF_LINE),
  ];
  const top = shrink([[0, 0], ...outline]);
  const sides = getSides(name, layer).map((letter, index) => {
    const ends = [outline[index], outline[index + 1]];
    return {
      letter,
      points: shrink([
        ...ends.map((point) => scale(point, SIDE_START)),
        ...ends.toReversed().map((point) => scale(point, SIDE_END)),
      ]),
    };
  });
  return {
    name,
    layer,
    body: write([
      [0, 0],
      ...outline.map((point) => scale(point, SIDE_END + 0.02)),
    ]),
    middle: scale(toPoint(first + width / 2, layer, 1), isCorner ? 0.82 : 0.75),
    stickers: [{ letter: name[0], points: top }, ...sides].map(
      ({ letter, points }) => ({
        letter,
        points: write(points),
        middle: getMiddle(points),
      })
    ),
  };
};

// All pieces of a layer. shown: which stickers have their colour. The others have no letter.
export const drawLayer = (pieces, layer, shown) => {
  const letters = shown && new Map(shown.map(parseSticker));
  return pieces
    .filter((piece) => piece.layer === layer)
    .map((piece) => {
      const drawing = drawPiece(piece);
      const own = letters ? (letters.get(piece.name) ?? []) : [...piece.name];
      return {
        ...drawing,
        id: piece.id,
        stickers: drawing.stickers.map((sticker) => ({
          ...sticker,
          letter: own.includes(sticker.letter) ? sticker.letter : null,
        })),
      };
    });
};

const LENGTH_OF_CUT = 1.95;

// The line through a layer along which / cuts, from the front to the back.
export const drawCut = (layer) =>
  [FIRST_CUT, FIRST_CUT + UNITS / 2].map((unit) =>
    toPoint(unit, layer, LENGTH_OF_CUT)
  );

// Where something goes at a unit, such as an arrow or a number.
export const getPlaceOfUnit = (unit, layer, length) =>
  toPoint(unit, layer, length);

// An arrow around a layer, a quarter turn clockwise. It stands on the side, where the cut is
// far away. Gives the points of its line, and the two of its head.
const TURN_LENGTH = 1.62;
const HEAD = 0.26;

export const drawTurn = (layer) => {
  // The units go the other way round when they are seen from above.
  const units = [0, 1, 2, 3].map((unit) =>
    layer === "U" ? 4 - unit : 1 + unit
  );
  const line = units.map((unit) => toPoint(unit, layer, TURN_LENGTH));
  const end = line.at(-1);
  const before = toPoint(
    units.at(-1) + (layer === "U" ? HEAD : -HEAD) * 2,
    layer,
    TURN_LENGTH
  );
  const back = end.map((value, axis) => before[axis] - value);
  const aside = [-back[1], back[0]];
  const head = [1, -1].map((side) =>
    end.map(
      (value, axis) => value + 0.8 * back[axis] + side * 0.6 * aside[axis]
    )
  );
  const [from, to] = [line[0], end].map((point) =>
    point.map((value) => value.toFixed(3)).join()
  );
  const [one, other] = head.map((point) =>
    point.map((value) => value.toFixed(3)).join()
  );
  return `M${from} A${TURN_LENGTH},${TURN_LENGTH} 0 0 1 ${to} M${one} L${to} L${other}`;
};

// The middle layer from the front: the left half never moves, and the right one is narrow and
// has the colour of the back while it is turned over. From 0 to 1.
const CUT_IN_FRONT = (1 - Math.tan(Math.PI / UNITS)) / 2;

export const drawMiddle = (isFlipped) => [
  { letter: "F", from: 0, to: CUT_IN_FRONT },
  isFlipped
    ? { letter: "B", from: CUT_IN_FRONT, to: 2 * CUT_IN_FRONT }
    : { letter: "F", from: CUT_IN_FRONT, to: 1 },
];
