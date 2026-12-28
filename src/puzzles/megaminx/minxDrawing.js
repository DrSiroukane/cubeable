// Where the stickers of a Megaminx are, for everything that is drawn flat: a side to type in,
// all twelve sides folded open, and the pictures on the sheets.
import { MINX_NORMALS, MINX_SIDES, NEIGHBOURS } from "./minxTurns.js";

// From the middle of a side to its edges, if an edge of it is 1 wide, and to the cuts.
const TO_EDGE = 0.68819;
const TO_CUT = TO_EDGE - 0.36;
export const TO_TIP = 0.85065;
// From the middle of the Megaminx to a side.
const TO_SIDE = 1.11352;

// How far the cuts are from the middle of an edge, where they meet it.
const CUT_ALONG =
  (TO_CUT - TO_EDGE * Math.cos((2 * Math.PI) / 5)) /
  Math.sin((2 * Math.PI) / 5);

const TWO_SIDES = (2 * Math.PI) / 5;

// Where two lines meet that are this far from the middle, in the directions of two edges.
// Edge 0 is above, and the others follow clockwise. y goes down, as in a picture.
const meet = (one, distance, other, otherDistance) => {
  const [a, b] = [one, other].map((edge) => edge * TWO_SIDES);
  const [ax, ay, bx, by] = [
    Math.sin(a),
    -Math.cos(a),
    Math.sin(b),
    -Math.cos(b),
  ];
  const size = ax * by - ay * bx;
  return [
    (distance * by - otherDistance * ay) / size,
    (otherDistance * ax - distance * bx) / size,
  ];
};

const getMiddle = (corners) =>
  [0, 1].map(
    (axis) =>
      corners.reduce((sum, corner) => sum + corner[axis], 0) / corners.length
  );

const EDGES = [0, 1, 2, 3, 4];

// The stickers of a side with one edge above: { kind, edge, corners }. gap: between two of
// them. A corner is between its edge and the next one.
const drawStickers = (gap) => {
  const [outer, inner, cut] = [
    TO_EDGE - gap / 2,
    TO_CUT + gap / 2,
    TO_CUT - gap / 2,
  ];
  const centre = {
    kind: "centre",
    corners: EDGES.map((edge) => meet(edge, cut, (edge + 1) % 5, cut)),
  };
  const edges = EDGES.map((edge) => {
    const [before, after] = [(edge + 4) % 5, (edge + 1) % 5];
    return {
      kind: "edge",
      edge,
      corners: [
        meet(edge, outer, before, cut),
        meet(edge, outer, after, cut),
        meet(edge, inner, after, cut),
        meet(edge, inner, before, cut),
      ],
    };
  });
  const corners = EDGES.map((edge) => {
    const after = (edge + 1) % 5;
    return {
      kind: "corner",
      edge,
      corners: [
        meet(edge, outer, after, outer),
        meet(edge, inner, after, outer),
        meet(edge, inner, after, inner),
        meet(edge, outer, after, inner),
      ],
    };
  });
  return [centre, ...edges, ...corners];
};

const turnPoint =
  (angle) =>
  ([x, y]) => [
    x * Math.cos(angle) - y * Math.sin(angle),
    x * Math.sin(angle) + y * Math.cos(angle),
  ];

export const writePoints = (points) =>
  points
    .map((point) => point.map((value) => value.toFixed(3)).join())
    .join(" ");

const OUTLINE = EDGES.map((edge) =>
  meet(edge, TO_EDGE, (edge + 1) % 5, TO_EDGE)
);

// Which side is above when a side faces you, or below. The upper ones are held with grey on
// top, and the lower ones with white at the bottom.
const ABOVE = { F: "U", R: "U", C: "U", G: "U", L: "U", D: "" };
const BELOW = { U: "F", D: "B", H: "D", K: "D", B: "D", N: "D", J: "D" };

const getUprightAngle = (side) => {
  const above = NEIGHBOURS[side].indexOf(ABOVE[side]);
  if (above >= 0) return -above * TWO_SIDES;
  return Math.PI - NEIGHBOURS[side].indexOf(BELOW[side]) * TWO_SIDES;
};

// One side, turned by this angle: { whole, stickers: { [place]: { points, corners, middle } } }.
// A place has the letters of the sides that meet there, the side itself first.
const drawSide = (side, angle, gap) => {
  const turn = turnPoint(angle);
  const around = NEIGHBOURS[side];
  return {
    corners: OUTLINE.map(turn),
    whole: writePoints(OUTLINE.map(turn)),
    stickers: drawStickers(gap).map(({ kind, edge, corners }) => {
      const others = { centre: 0, edge: 1, corner: 2 }[kind];
      const turned = corners.map(turn);
      return {
        place: [
          side,
          ...[edge, edge + 1].slice(0, others).map((one) => around[one % 5]),
        ],
        corners: turned,
        points: writePoints(turned),
        middle: getMiddle(turned),
      };
    }),
  };
};

export const drawUprightSide = (side, gap) =>
  drawSide(side, getUprightAngle(side), gap);

// Folded open: five sides around one, twice. top and front: the side in the middle of the
// first one, and the side below it.
export const drawOpen = (gap, top = "U", front = "F") => {
  const makeFlower = (middle, angle, left) => {
    const petals = NEIGHBOURS[middle].map((side, edge) => {
      const direction = edge * TWO_SIDES + angle;
      const back = NEIGHBOURS[side].indexOf(middle);
      return {
        side,
        // The edge that touches the middle one looks there.
        angle: direction + Math.PI - back * TWO_SIDES,
        at: [
          left + 2 * TO_EDGE * Math.sin(direction),
          -2 * TO_EDGE * Math.cos(direction),
        ],
      };
    });
    return [{ side: middle, angle, at: [left, 0] }, ...petals];
  };
  const angle = Math.PI - NEIGHBOURS[top].indexOf(front) * TWO_SIDES;
  // The second flower fits beside the first one, with a tip of it above.
  const bottom = MINX_SIDES.find(
    (side) =>
      side !== top &&
      !NEIGHBOURS[top].some((one) => one === side) &&
      !NEIGHBOURS[side].some((one) => NEIGHBOURS[top].includes(one))
  );
  const beside = NEIGHBOURS[front].find(
    (side, index) =>
      NEIGHBOURS[bottom].includes(side) &&
      NEIGHBOURS[bottom].includes(NEIGHBOURS[front][(index + 1) % 5])
  );
  const otherAngle = -NEIGHBOURS[bottom].indexOf(beside) * TWO_SIDES;
  const flowers = [
    ...makeFlower(top, angle, 0),
    ...makeFlower(bottom, otherAngle, OPEN_STEP),
  ];
  return Object.fromEntries(
    flowers.map(({ side, angle: turned, at }) => [
      side,
      { at, ...drawSide(side, turned, gap) },
    ])
  );
};

const FLOWER_SIZE = 2 * TO_EDGE + TO_TIP;
const OPEN_STEP = 4.35;
export const OPEN_BOX = [
  -FLOWER_SIZE - 0.1,
  -FLOWER_SIZE - 0.1,
  2 * FLOWER_SIZE + OPEN_STEP + 0.2,
  2 * FLOWER_SIZE + 0.2,
].map((value) => Number(value.toFixed(2)));

const add = (...vectors) =>
  vectors[0].map((_, axis) =>
    vectors.reduce((sum, vector) => sum + vector[axis], 0)
  );
const scale = (vector, factor) => vector.map((value) => value * factor);
const dot = (one, other) =>
  one.reduce((sum, value, axis) => sum + value * other[axis], 0);
const cross = ([a, b, c], [d, e, f]) => [
  b * f - c * e,
  c * d - a * f,
  a * e - b * d,
];
const normalize = (vector) => scale(vector, 1 / Math.hypot(...vector));

// From a point of a flat side, with its first neighbour above, to a point in space.
const putInSpace = (side) => {
  const normal = MINX_NORMALS[side];
  const first = MINX_NORMALS[NEIGHBOURS[side][0]];
  const up = normalize(add(first, scale(normal, -dot(first, normal))));
  const right = cross(up, normal);
  return ([x, y]) =>
    add(scale(normal, TO_SIDE), scale(right, x), scale(up, -y));
};

const DEGREE = Math.PI / 180;

// How far it is turned, and how far it is tilted.
const LOOKS = {
  // The front, the top and the right side.
  above: { turn: 24 * DEGREE, tilt: 36 * DEGREE },
  // The side below on the right too.
  side: { turn: 26 * DEGREE, tilt: 12 * DEGREE },
  // Straight at the front, with both sides below it.
  front: { turn: 0, tilt: 12 * DEGREE },
  // The white side.
  below: { turn: 24 * DEGREE, tilt: -48 * DEGREE },
};

const makeProjection =
  ({ turn, tilt }) =>
  ([x, y, z]) => {
    const right = x * Math.cos(turn) - z * Math.sin(turn);
    const near = x * Math.sin(turn) + z * Math.cos(turn);
    return [right, near * Math.sin(tilt) - y * Math.cos(tilt)];
  };

const isSeen = (side, { turn, tilt }) => {
  const [x, y, z] = MINX_NORMALS[side];
  const near = x * Math.sin(turn) + z * Math.cos(turn);
  return near * Math.cos(tilt) + y * Math.sin(tilt) > 0.05;
};

// The sides in sight: { [side]: { corners, stickers } }, as in drawSide.
export const drawInSpace = (gap, name) => {
  const look = LOOKS[name];
  const project = makeProjection(look);
  return Object.fromEntries(
    MINX_SIDES.filter((side) => isSeen(side, look)).map((side) => {
      const { corners, stickers } = drawSide(side, 0, gap);
      const putSide = putInSpace(side);
      const put = (point) => project(putSide(point));
      return [
        side,
        {
          corners: corners.map(put),
          stickers: stickers.map(({ place, corners: flat, middle }) => ({
            place,
            corners: flat.map(put),
            middle: put(middle),
          })),
        },
      ];
    })
  );
};

// The top from above with the front below, and what the sides around it show of the upper
// layer, as thin strips. The last layer is nearly always drawn like this.
const STRIP = [TO_EDGE + 0.07, TO_EDGE + 0.24];

export const drawTop = (gap) => {
  const { corners, stickers } = drawUprightSide("U", gap);
  const angle = getUprightAngle("U");
  const ring = NEIGHBOURS.U;
  const strips = ring.map((side, edge) => {
    const turn = turnPoint(angle + edge * TWO_SIDES);
    // Along the edge, from one corner to the next one clockwise.
    const cuts = [-0.5, -CUT_ALONG, CUT_ALONG, 0.5];
    const [before, after] = [ring[(edge + 4) % 5], ring[(edge + 1) % 5]];
    return {
      side,
      stickers: [
        [side, "U", before],
        [side, "U"],
        [side, "U", after],
      ].map((place, index) => {
        const [from, to] = [cuts[index] + gap / 2, cuts[index + 1] - gap / 2];
        const flat = [
          [from, -STRIP[1]],
          [to, -STRIP[1]],
          [to, -STRIP[0]],
          [from, -STRIP[0]],
        ].map(turn);
        return { place, corners: flat, middle: getMiddle(flat) };
      }),
    };
  });
  return Object.fromEntries([
    ["U", { corners, stickers }],
    ...strips.map(({ side, ...strip }) => [side, strip]),
  ]);
};
