// How a Megaminx is drawn, touched and looked at. The 3D app asks this wherever a cube and a
// Megaminx are not the same.
import * as THREE from "three";
import {
  ABOVE_BODY,
  makeBody,
  makeGeometry,
  makeSticker,
} from "../skewb/roundPiece.js";
import {
  NAMES_OF_SIDES,
  NEIGHBOURS,
  MINX_NORMALS,
  MINX_SIDES,
} from "./minxTurns.js";
import {
  SIDES_OF_ROTATIONS,
  getSolvedMinx,
  isMove,
  parseMove,
} from "./minxMoves.js";

// For the distance of the camera, it is as big as a cube with this many layers.
export const MINX_SIZE = 3.2;

// From the middle to each side, and to the cut behind it.
const RADIUS = 1.72;
const CUT = 0.71 * RADIUS;

// Its pieces are much smaller than those of a cube. So they are made bigger first, and then
// made smaller together with their round edges.
const SCALE = 0.6;

const NORMALS = Object.fromEntries(
  Object.entries(MINX_NORMALS).map(([side, normal]) => [
    side,
    new THREE.Vector3(...normal),
  ])
);

// Where three flat sides meet, each this far from the middle.
const meet = (sides, distances) => {
  const [a, b, c] = sides.map((side) => NORMALS[side]);
  return new THREE.Vector3(...distances).applyMatrix3(
    new THREE.Matrix3()
      .set(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z)
      .invert()
  );
};

const FAR = RADIUS / SCALE;
const NEAR = CUT / SCALE;

// A block with eight corners. ends: for each of its three directions, the two flat sides
// there, as [side, distance].
const makeBlock = (ends) => {
  const choices = [0, 1].flatMap((a) =>
    [0, 1].flatMap((b) => [0, 1].map((c) => [a, b, c]))
  );
  const points = choices.map((choice) => {
    const chosen = choice.map((end, direction) => ends[direction][end]);
    return meet(
      chosen.map(([side]) => side),
      chosen.map(([, distance]) => distance)
    );
  });
  const getSide = (direction, end) =>
    choices.flatMap((choice, index) =>
      choice[direction] === end ? index : []
    );
  return {
    points,
    getSide,
    sides: [0, 1, 2].flatMap((direction) =>
      [0, 1].map((end) => getSide(direction, end))
    ),
  };
};

const makeStickerOf = (side, corners) => {
  const points = makeSticker(corners, NORMALS[side]);
  // The first point is the middle of its round outline.
  return { name: side, normal: NORMALS[side], middle: points[0], points };
};

// Between its sides and the cuts behind them. An edge ends at the cuts of the two sides
// that touch both of its own.
const makeCornerOrEdge = (names) => {
  const ends = names.map((side) => [
    [side, FAR],
    [side, NEAR],
  ]);
  if (names.length === 2) {
    const [one, other] = names;
    ends.push(
      NEIGHBOURS[one]
        .filter((side) => NEIGHBOURS[other].includes(side))
        .map((side) => [side, NEAR])
    );
  }
  const { points, sides, getSide } = makeBlock(ends);
  return {
    body: makeBody(points, sides),
    stickers: names.map((side, direction) =>
      makeStickerOf(
        side,
        getSide(direction, 0).map((index) => points[index])
      )
    ),
  };
};

const makeCentre = ([side]) => {
  const around = NEIGHBOURS[side];
  const makeRing = (distance) =>
    around.map((one, index) =>
      meet([side, one, around[(index + 1) % 5]], [distance, NEAR, NEAR])
    );
  const outer = makeRing(FAR);
  const between = around.map((_, index) => {
    const next = (index + 1) % 5;
    return [index, next, next + 5, index + 5];
  });
  return {
    body: makeBody(
      [...outer, ...makeRing(NEAR)],
      [[0, 1, 2, 3, 4], [5, 6, 7, 8, 9], ...between]
    ),
    stickers: [makeStickerOf(side, outer)],
  };
};

const PIECES = new Map(
  getSolvedMinx().map(({ id, faces }) => {
    const names = Object.keys(faces);
    return [id, (names.length === 1 ? makeCentre : makeCornerOrEdge)(names)];
  })
);

const makePieceGeometry = ({ id, faces }, getColor) =>
  makeGeometry(PIECES.get(id), faces, getColor).scale(SCALE, SCALE, SCALE);

const FRONT = new THREE.Vector3(0, 0, 1);
const SIGN_SIZES = { 1: 0.24, 2: 0.13, 3: 0.14 };

// Where a sign goes on each sticker of a piece.
const getSignPlaces = ({ id }) => {
  const { stickers } = PIECES.get(id);
  return Object.fromEntries(
    stickers.map(({ name, normal, middle }) => [
      name,
      {
        position: middle
          .clone()
          .multiplyScalar(SCALE)
          .addScaledVector(normal, ABOVE_BODY),
        quaternion: new THREE.Quaternion().setFromUnitVectors(FRONT, normal),
        size: SIGN_SIZES[stickers.length],
      },
    ])
  );
};

const findFace = (point) =>
  MINX_SIDES.reduce((best, other) =>
    point.dot(NORMALS[other]) > point.dot(NORMALS[best]) ? other : best
  );

// Finds what is under a finger: { id, point, face }.
const findTouched = (camera, screenPosition, uiPieces) => {
  camera.updateMatrixWorld();
  const raycaster = new THREE.Raycaster();
  raycaster.setFromCamera(screenPosition, camera);
  const [hit] = raycaster.intersectObjects(uiPieces, false);
  if (!hit) return null;
  const { point } = hit;
  return { id: hit.object.userData, point, face: findFace(point) };
};

// This is the cosine. The five rows of a side go in five directions, so one of them is
// always near.
const MIN_SIMILARITY = 0.6;

// Which turn a swipe makes that begins at this point: that of the layer behind an edge of
// this side. In the middle of a side, it is the layer that is nearest.
export const getMinxTurn = (camera, size, { point }, swipe) => {
  const side = findFace(point);
  const normal = NORMALS[side];
  const toPixels = (position) => {
    const { x, y } = position.clone().project(camera);
    return new THREE.Vector2((x * size.width) / 2, (y * size.height) / 2);
  };
  const start = toPixels(point);
  const layers = NEIGHBOURS[side].filter(
    (other) => point.dot(NORMALS[other]) > CUT
  );
  const [best] = (layers.length ? layers : NEIGHBOURS[side])
    .map((other) => {
      const direction = normal.clone().cross(NORMALS[other]).normalize();
      const onScreen = toPixels(
        point.clone().addScaledVector(direction, 0.1)
      ).sub(start);
      return {
        other,
        distance: point.dot(NORMALS[other]),
        similarity: onScreen.normalize().dot(swipe.clone().normalize()),
      };
    })
    .filter(({ similarity }) => Math.abs(similarity) > MIN_SIMILARITY)
    .sort((one, other) =>
      layers.length
        ? Math.abs(other.similarity) - Math.abs(one.similarity)
        : other.distance - one.distance
    );
  if (!best) return null;
  return `${NAMES_OF_SIDES[best.other]}${best.similarity > 0 ? "" : "'"}`;
};

const ROW_DISTANCE = (RADIUS + CUT) / 2;
const ARROW_LENGTH = 1.25;
const LONG_ARROW_LENGTH = 1.7;
const ARROW_SIZE = 0.75;

// The turns of a scramble leave one side where it is: { R: "L", D: "U" }.
const FIXED_SIDES = { R: "L", D: "U" };

const findAxis = ({ id, name }) => {
  if (name in SIDES_OF_ROTATIONS) return NORMALS[SIDES_OF_ROTATIONS[name]];
  if (/[+-]/.test(id)) return NORMALS[FIXED_SIDES[name]].clone().negate();
  return NORMALS[MINX_SIDES.find((side) => NAMES_OF_SIDES[side] === name)];
};

// An arrow on each of the five sides around the one that turns. If more than its layer turns
// along, they go around the middle, with the ones that are easier to see first.
export const placeMinxArrows = ({ id }) => {
  const move = parseMove(id);
  const axis = findAxis(move);
  const isLayer = !(move.name in SIDES_OF_ROTATIONS) && !/[+-]/.test(id);
  const isBackwards = /'|--/.test(id);
  const isBeside = (normal) => {
    const height = normal.dot(axis);
    return isLayer ? height > 0.4 && height < 0.9 : Math.abs(height) < 0.5;
  };
  return Object.values(NORMALS)
    .filter(isBeside)
    .map((normal) => {
      const clockwise = normal.clone().cross(axis).normalize();
      // Where the row of this layer is on that side.
      const aside = axis
        .clone()
        .addScaledVector(normal, -normal.dot(axis))
        .normalize();
      const distance = isLayer
        ? (ROW_DISTANCE - RADIUS * normal.dot(axis)) / aside.dot(axis)
        : 0;
      return {
        position: normal
          .clone()
          .multiplyScalar(RADIUS)
          .addScaledVector(aside, distance),
        normal: normal.clone(),
        direction: isBackwards ? clockwise.negate() : clockwise,
        length: isLayer ? ARROW_LENGTH : LONG_ARROW_LENGTH,
        size: ARROW_SIZE,
      };
    });
};

const LOOK_HEIGHT = 0.42;

// Between the front and the side next to it, a little nearer to the front.
const MINX_LOOKS = {
  right: { angle: 0.42 },
  left: { angle: -0.42 },
  // Straight at the front and the two sides below it.
  middle: { angle: 0.08, height: 0.05 },
  farRight: { angle: 0.42 + (2 * Math.PI) / 5 },
  farLeft: { angle: -0.42 - (2 * Math.PI) / 5 },
  U: { angle: 0.3, height: 0.95 },
  D: { angle: 0.3, height: -0.85 },
  F: { angle: 0.15, height: 0.35 },
  R: { angle: 0.95, height: 0.35 },
  L: { angle: -0.95, height: 0.35 },
  C: { angle: 2.2, height: 0.35 },
  G: { angle: -2.2, height: 0.35 },
  H: { angle: 0.5, height: -0.15 },
  J: { angle: -0.5, height: -0.15 },
  K: { angle: 1.7, height: -0.2 },
  N: { angle: -1.7, height: -0.2 },
  B: { angle: Math.PI - 0.3, height: -0.2 },
};

const MIN_IN_SIGHT = 0.12;
const LABEL_DISTANCE = 0.25;

const isFaceInSight = (camera, normal, min) =>
  camera.position.dot(normal) - RADIUS > min * camera.position.length();

// From the middle of a side to its lowest corner, and to its upper edge.
const TO_CORNER = 0.7639 * RADIUS;
const TO_EDGE = 0.618 * RADIUS;

// Where the label of the front goes: at the edge that is nearer to that of the picture.
const getFrontSpot = (camera) => {
  const normal = NORMALS.F;
  const up = new THREE.Vector3(0, 1, 0)
    .addScaledVector(normal, -normal.y)
    .normalize();
  const isBelow = camera.position.y < 0;
  const distance = isBelow
    ? TO_EDGE + LABEL_DISTANCE
    : -TO_CORNER - LABEL_DISTANCE;
  return {
    isInSight: isFaceInSight(camera, normal, MIN_IN_SIGHT),
    point: normal.clone().multiplyScalar(RADIUS).addScaledVector(up, distance),
  };
};

// Whether the user can see a piece from here.
const isInSight = (camera, uiPiece) =>
  PIECES.get(uiPiece.userData).stickers.some(({ normal }) =>
    isFaceInSight(
      camera,
      normal.clone().applyQuaternion(uiPiece.quaternion),
      0.1
    )
  );

export const createMinxShape = () => ({
  holder: new THREE.Group(),
  size: MINX_SIZE,
  looks: MINX_LOOKS,
  height: LOOK_HEIGHT,
  numSides: 5,
  // The colours have to be exactly right on every face, so no light is needed.
  material: new THREE.MeshBasicMaterial({ vertexColors: true }),
  isMove,
  makePieceGeometry,
  getSignPlaces,
  isInSight,
  getFrontSpot,
  placeArrows: placeMinxArrows,
  findTouched,
  getTurn: getMinxTurn,
});
