// How a Square-1 is drawn, touched and looked at. The 3D app asks this wherever a cube and a
// Square-1 are not the same.
import * as THREE from "three";
import {
  ABOVE_BODY,
  makeBody,
  makeGeometry,
  makeSticker,
} from "../skewb/roundPiece.js";
import {
  LEFT_MIDDLE,
  UNITS,
  getAngle,
  getSolvedSquare1,
  isMove,
} from "./square1Moves.js";

// It is as wide as a cube with three layers, but the corners stand out while it has another
// shape. So the camera is a little further away.
const WIDTH = 3;
export const SQUARE1_SIZE = 3.6;

const HALF = WIDTH / 2;
const EDGE_OF_LAYER = HALF / 3;
const FARTHEST = HALF * Math.SQRT2;

const UP = new THREE.Vector3(0, 1, 0);

const NORMALS = {
  up: UP,
  down: new THREE.Vector3(0, -1, 0),
  left: new THREE.Vector3(-1, 0, 0),
  right: new THREE.Vector3(1, 0, 0),
  front: new THREE.Vector3(0, 0, 1),
  back: new THREE.Vector3(0, 0, -1),
};

const LETTERS = {
  up: "U",
  down: "D",
  left: "L",
  right: "R",
  front: "F",
  back: "B",
};

// The way to a unit, with half ones for the lines between them.
const getDirection = (unit) => {
  const angle = getAngle(unit);
  return new THREE.Vector3(Math.sin(angle), 0, Math.cos(angle));
};

// Where that way leaves the square.
const getEndOfLine = (unit) => {
  const direction = getDirection(unit);
  const { x, z } = direction;
  return direction.multiplyScalar(HALF / Math.max(Math.abs(x), Math.abs(z)));
};

// The outline of each piece from above. Those of the layers begin in the middle.
const CENTRE = new THREE.Vector3();
const FIRST_CUT = -0.5;
const SECOND_CUT = FIRST_CUT + UNITS / 2;

const getOutline = ({ name, layer, start }) => {
  if (layer === "M") {
    const isLeft = name === LEFT_MIDDLE;
    const corners = [1.5, 4.5, 7.5, 10.5].filter(
      (unit) => unit > SECOND_CUT === isLeft
    );
    return [FIRST_CUT, ...corners, SECOND_CUT].map(getEndOfLine);
  }
  const isCorner = name.length === 3;
  const units = isCorner ? [-0.5, 0.5, 1.5] : [-0.5, 0.5];
  return [CENTRE, ...units.map((unit) => getEndOfLine(start + unit))];
};

const LEVELS = {
  U: [EDGE_OF_LAYER, HALF],
  M: [-EDGE_OF_LAYER, EDGE_OF_LAYER],
  D: [-HALF, -EDGE_OF_LAYER],
};

const isOnSide = (normal) => (point) =>
  Math.abs(point.dot(normal) - HALF) < 0.001;

const makePiece = (piece) => {
  const outline = getOutline(piece);
  const points = LEVELS[piece.layer].flatMap((height) =>
    outline.map((point) => point.clone().setY(height))
  );
  const { length } = outline;
  const indexes = outline.map((_, index) => index);
  const body = makeBody(points, [
    indexes,
    indexes.map((index) => index + length),
    ...indexes.map((index) => {
      const next = (index + 1) % length;
      return [index, next, next + length, index + length];
    }),
  ]);
  const stickers = Object.keys(piece.faces).map((name) => {
    const normal = NORMALS[name];
    const shape = makeSticker(points.filter(isOnSide(normal)), normal);
    // The middle of its round outline.
    return { name, normal, middle: shape[0], points: shape };
  });
  return { body, stickers, layer: piece.layer };
};

const PIECES = new Map(
  getSolvedSquare1().map((piece) => [piece.id, makePiece(piece)])
);

const makePieceGeometry = ({ id, faces }, getColor) =>
  makeGeometry(PIECES.get(id), faces, getColor);

const FRONT = new THREE.Vector3(0, 0, 1);
const SIGN_SIZES = { corner: 0.32, edge: 0.24, middle: 0.4 };

const getSignSize = ({ layer, stickers }) => {
  if (layer === "M") return SIGN_SIZES.middle;
  return SIGN_SIZES[stickers.length === 3 ? "corner" : "edge"];
};

// Where a sign goes on each sticker of a piece.
const getSignPlaces = ({ id }) => {
  const piece = PIECES.get(id);
  return Object.fromEntries(
    piece.stickers.map(({ name, normal, middle }) => [
      name,
      {
        position: middle.clone().addScaledVector(normal, ABOVE_BODY),
        quaternion: new THREE.Quaternion().setFromUnitVectors(FRONT, normal),
        size: getSignSize(piece),
      },
    ])
  );
};

const findFace = (normal) =>
  Object.keys(NORMALS).reduce((best, other) =>
    normal.dot(NORMALS[other]) > normal.dot(NORMALS[best]) ? other : best
  );

// Finds what is under a finger: { id, point, normal, face }.
const findTouched = (camera, screenPosition, uiPieces) => {
  camera.updateMatrixWorld();
  const raycaster = new THREE.Raycaster();
  raycaster.setFromCamera(screenPosition, camera);
  const [hit] = raycaster.intersectObjects(uiPieces, false);
  if (!hit) return null;
  const normal = hit.face.normal
    .clone()
    .transformDirection(hit.object.matrixWorld);
  return {
    id: hit.object.userData,
    point: hit.point,
    normal,
    face: LETTERS[findFace(normal)],
  };
};

// The right half turns around this line.
const SLASH_AXIS = getDirection((FIRST_CUT + SECOND_CUT) / 2);

// How much a turn must look like the swipe. This is the cosine.
const MIN_SIMILARITY = 0.5;

// Which turn a swipe makes that begins at this point: to the side, one of the two layers, and
// up or down, the right half.
export const getSquare1Turn = (camera, size, { point, normal }, swipe) => {
  const toPixels = (position) => {
    const { x, y } = position.clone().project(camera);
    return new THREE.Vector2((x * size.width) / 2, (y * size.height) / 2);
  };
  const start = toPixels(point);
  // Clockwise for who looks from outside, and along the face under the finger.
  const getDirectionAround = (axis) =>
    point.clone().cross(axis).projectOnPlane(normal);
  const compare = (axis, direction = getDirectionAround(axis)) => {
    direction.normalize().multiplyScalar(0.1);
    return toPixels(point.clone().add(direction))
      .sub(start)
      .normalize()
      .dot(swipe.clone().normalize());
  };
  // On the right, every way would be around it. There, it is up or down.
  const isOnRight = normal.dot(SLASH_AXIS) > 0.8;
  const wayOfSlash = isOnRight ? UP.clone() : undefined;
  const isUpper = point.y > EDGE_OF_LAYER;
  const isLower = point.y < -EDGE_OF_LAYER;
  const [best] = [
    ...(isUpper ? [{ letter: "U", similarity: compare(UP) }] : []),
    ...(isLower ? [{ letter: "D", similarity: compare(NORMALS.down) }] : []),
    ...(point.dot(SLASH_AXIS) > 0
      ? [{ letter: "/", similarity: compare(SLASH_AXIS, wayOfSlash) }]
      : []),
  ].sort((a, b) => Math.abs(b.similarity) - Math.abs(a.similarity));
  if (!best || Math.abs(best.similarity) < MIN_SIMILARITY) return null;
  // Half a turn ends the same both ways.
  if (best.letter === "/") return "/";
  return `${best.letter}${best.similarity > 0 ? "" : "'"}`;
};

const ARROW_LENGTH = 1.9;
const SLASH_ARROW_LENGTH = 1.7;
// How far the arrows of / are from the middle, on the half that turns.
const SLASH_DISTANCE = 0.95;
const WIDTH_OF_ARROW = 0.45;
const ABOVE_PIECES = 0.05;

const SIDES = ["front", "right", "back", "left"].map((name) => NORMALS[name]);

// How far the pieces stand out on this side, near the arrow. Two pieces do not have to
// be in the way for that: a layer is never further out than its corners.
const getReach = (pieces, normal, isNear) => {
  const reach = pieces
    .flatMap(({ layer, name, start }) =>
      layer === "M" ? [] : getCornerPoints(name, start)
    )
    .filter(isNear)
    .map((point) => point.dot(normal));
  return Math.max(HALF, ...reach);
};

// The points that stand out most: the tip of a corner, and the two ends of its sides.
function getCornerPoints(name, start) {
  if (name.length === 2) return [];
  return [getDirection(start + 0.5).multiplyScalar(FARTHEST)];
}

const placeLayerArrows = (units, isUpper, pieces) => {
  const layer = pieces.filter((piece) => piece.layer === (isUpper ? "U" : "D"));
  const height = (EDGE_OF_LAYER + HALF) / 2;
  const isClockwise = units > 0;
  return SIDES.map((normal) => {
    const aside = normal.clone().cross(UP);
    const reach = getReach(
      layer,
      normal,
      (point) => Math.abs(point.dot(aside)) < ARROW_LENGTH / 2
    );
    const direction = aside.clone();
    // The upper layer goes to the left in front, and the lower one to the right.
    if (isClockwise !== isUpper) direction.negate();
    return {
      position: normal
        .clone()
        .multiplyScalar(reach + ABOVE_PIECES)
        .setY(isUpper ? height : -height),
      normal,
      direction,
      length: ARROW_LENGTH,
    };
  });
};

const placeSlashArrows = (pieces) => {
  const forward = getDirection(FIRST_CUT);
  return [forward, UP, forward.clone().negate(), NORMALS.down].map((normal) => {
    const isFlat = normal.y !== 0;
    const reach = isFlat
      ? HALF
      : getReach(
          pieces,
          normal,
          (point) =>
            Math.abs(point.dot(SLASH_AXIS) - SLASH_DISTANCE) < WIDTH_OF_ARROW
        );
    return {
      position: SLASH_AXIS.clone()
        .multiplyScalar(SLASH_DISTANCE)
        .addScaledVector(normal, reach + ABOVE_PIECES),
      normal,
      // Up in front, like R on a cube.
      direction: normal.clone().cross(SLASH_AXIS),
      length: SLASH_ARROW_LENGTH,
    };
  });
};

export const placeSquare1Arrows = ({ id, layers }, pieces) => {
  if (id === "/") return placeSlashArrows(pieces);
  return layers.flatMap((units, index) =>
    units === 0 ? [] : placeLayerArrows(units, index === 0, pieces)
  );
};

// The cut can be seen in front, with the half that turns on the right of it.
const LOOK_HEIGHT = 0.52;

const SQUARE1_LOOKS = {
  right: { angle: 0.42 },
  left: { angle: -0.55 },
  farRight: { angle: 0.42 + Math.PI / 2 },
  farLeft: { angle: -0.42 - Math.PI / 2 },
  U: { angle: 0.32, height: 1.05 },
  D: { angle: 0.32, height: -0.75 },
  F: { angle: 0.2, height: 0.3 },
  L: { angle: -0.95, height: 0.3 },
  R: { angle: 0.95, height: 0.3 },
  B: { angle: Math.PI - 0.4, height: 0.3 },
};

const MIN_IN_SIGHT = 0.12;
const LABEL_DISTANCE = 0.35;

const isFaceInSight = (camera, normal, min) =>
  camera.position.dot(normal) - HALF > min * camera.position.length();

// Where the label of the front goes: at the edge that is nearer to that of the picture.
const getFrontSpot = (camera) => {
  const edge = (HALF + LABEL_DISTANCE) * (camera.position.y < 0 ? 1 : -1);
  return {
    isInSight: isFaceInSight(camera, NORMALS.front, MIN_IN_SIGHT),
    point: new THREE.Vector3(0, edge, HALF),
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

export const createSquare1Shape = () => ({
  holder: new THREE.Group(),
  size: SQUARE1_SIZE,
  looks: SQUARE1_LOOKS,
  height: LOOK_HEIGHT,
  numSides: 4,
  // The colours have to be exactly right on every face, so no light is needed.
  material: new THREE.MeshBasicMaterial({ vertexColors: true }),
  isMove,
  makePieceGeometry,
  getSignPlaces,
  isInSight,
  getFrontSpot,
  placeArrows: placeSquare1Arrows,
  findTouched,
  getTurn: getSquare1Turn,
});
