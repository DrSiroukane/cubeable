// How a Skewb is drawn, touched and looked at. The 3D app asks this wherever a cube and a
// Skewb are not the same.
import * as THREE from "three";
import { ABOVE_BODY, makeBody, makeSticker } from "./roundPiece.js";
import { SKEWB_CORNERS, getSolvedSkewb, isMove } from "./skewbMoves.js";

// For the distance of the camera, it is as big as a cube with this many layers.
export const SKEWB_SIZE = 3;

const HALF = SKEWB_SIZE / 2;

const NORMALS = {
  up: new THREE.Vector3(0, 1, 0),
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

const DIRECTIONS = Object.fromEntries(
  Object.entries(SKEWB_CORNERS).map(([letter, coords]) => [
    letter,
    new THREE.Vector3(...coords).normalize(),
  ])
);

const AXES = {
  x: NORMALS.right,
  y: NORMALS.up,
  z: NORMALS.front,
};

const isAlong = (normal, direction) => Math.abs(normal.dot(direction)) > 0.5;

// All the cuts go through the middle of the edges of the cube, and through its middle.
// So a corner is between three of those points and the corner of the cube.
const makeCorner = (names) => {
  const normals = names.map((name) => NORMALS[name]);
  const tip = normals
    .reduce((sum, normal) => sum.add(normal), new THREE.Vector3())
    .multiplyScalar(HALF);
  const middles = normals.map((normal) =>
    tip.clone().addScaledVector(normal, -HALF)
  );
  const inside = new THREE.Vector3();
  const points = [inside, tip, ...middles];
  return {
    // On each face are the tip and the two middles of the edges that end there.
    body: makeBody(points, [
      [1, 3, 4],
      [1, 2, 4],
      [1, 2, 3],
      [0, 3, 4],
      [0, 2, 4],
      [0, 2, 3],
    ]),
    // A middle leaves out one of the normals, so it is on the faces of the others.
    stickers: names.map((name, index) => ({
      name,
      corners: [tip, ...middles.filter((_, other) => other !== index)],
    })),
  };
};

// A centre is between four middles of edges and the middle of the cube.
const makeCentre = ([name]) => {
  const normal = NORMALS[name];
  const middles = Object.values(NORMALS)
    .filter((other) => !isAlong(other, normal))
    .map((other) => other.clone().add(normal).multiplyScalar(HALF));
  // Next to each other, and not opposite.
  const pairs = middles.flatMap((one, index) =>
    middles.flatMap((other, otherIndex) =>
      otherIndex > index && one.dot(other) > 0.1
        ? [[0, index + 1, otherIndex + 1]]
        : []
    )
  );
  return {
    body: makeBody([new THREE.Vector3(), ...middles], [[1, 2, 3, 4], ...pairs]),
    stickers: [{ name, corners: middles }],
  };
};

const PIECES = new Map(
  getSolvedSkewb().map(({ id, faces }) => {
    const names = Object.keys(faces);
    const { body, stickers } = (names.length === 1 ? makeCentre : makeCorner)(
      names
    );
    return [
      id,
      {
        body,
        stickers: stickers.map(({ name, corners }) => {
          const points = makeSticker(corners, NORMALS[name]);
          // The middle of its round outline.
          return { name, normal: NORMALS[name], middle: points[0], points };
        }),
      },
    ];
  })
);

// getColor: of a sticker by its letter, or of the body for "-".
const makePieceGeometry = ({ id, faces }, getColor) => {
  const { body, stickers } = PIECES.get(id);
  const positions = [];
  const colors = [];
  const add = ({ x, y, z }, { r, g, b }, brightness = 1) => {
    positions.push(x, y, z);
    colors.push(r * brightness, g * brightness, b * brightness);
  };
  const bodyColor = getColor("-");
  body.forEach(({ point, brightness }) => add(point, bodyColor, brightness));
  stickers.forEach(({ name, points }) => {
    const color = getColor(faces[name]);
    points.forEach((point) => add(point, color));
  });
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(positions, 3)
  );
  geometry.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  return geometry;
};

const FRONT = new THREE.Vector3(0, 0, 1);
const SIGN_SIZES = { corner: 0.26, centre: 0.45 };

// Where a sign goes on each sticker of a piece.
const getSignPlaces = ({ id }) => {
  const { stickers } = PIECES.get(id);
  return Object.fromEntries(
    stickers.map(({ name, normal, middle }) => [
      name,
      {
        position: middle.clone().addScaledVector(normal, ABOVE_BODY),
        quaternion: new THREE.Quaternion().setFromUnitVectors(FRONT, normal),
        size: SIGN_SIZES[stickers.length === 1 ? "centre" : "corner"],
      },
    ])
  );
};

const findFace = (point) =>
  Object.keys(NORMALS).reduce((best, other) =>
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
  return { id: hit.object.userData, point, face: LETTERS[findFace(point)] };
};

// Every cut goes across a face at an angle, so a swipe to the side and one up or down are
// both fine. This is the cosine.
const MIN_SIMILARITY = 0.45;

// Which turn a swipe makes that begins at this point. The half around the corner in front
// has no letter, as that corner never moves.
export const getSkewbTurn = (camera, size, { point }, swipe) => {
  const normal = NORMALS[findFace(point)];
  const toPixels = (position) => {
    const { x, y } = position.clone().project(camera);
    return new THREE.Vector2((x * size.width) / 2, (y * size.height) / 2);
  };
  const start = toPixels(point);
  const [best] = Object.keys(DIRECTIONS)
    .filter((letter) => point.dot(DIRECTIONS[letter]) > 0)
    .map((letter) => {
      // Clockwise, along the cut across this face.
      const direction = normal.clone().cross(DIRECTIONS[letter]);
      direction.normalize().multiplyScalar(0.1);
      const onScreen = toPixels(point.clone().add(direction)).sub(start);
      return {
        letter,
        similarity: onScreen.normalize().dot(swipe.clone().normalize()),
      };
    })
    .sort((a, b) => Math.abs(b.similarity) - Math.abs(a.similarity));
  if (!best || Math.abs(best.similarity) < MIN_SIMILARITY) return null;
  return `${best.letter}${best.similarity > 0 ? "" : "'"}`;
};

// How far an arrow is from the middle of a face, towards the corner that turns.
const ARROW_DISTANCE = 0.3;
const ARROW_LENGTH = 1.7;
const LONG_ARROW_LENGTH = 2.2;

// An arrow on each face that turns along, or on the four around the whole Skewb.
export const placeSkewbArrows = ({ id }) => {
  const [letter, suffix] = id;
  const isWhole = letter in AXES;
  const axis = isWhole ? AXES[letter] : DIRECTIONS[letter];
  const faces = Object.values(NORMALS).filter((normal) =>
    isWhole ? !isAlong(normal, axis) : normal.dot(axis) > 0
  );
  return faces.map((normal) => {
    const aside = axis.clone().addScaledVector(normal, -normal.dot(axis));
    const position = normal
      .clone()
      .multiplyScalar(HALF)
      .addScaledVector(aside.normalize(), isWhole ? 0 : ARROW_DISTANCE);
    const clockwise = normal.clone().cross(axis).normalize();
    return {
      position,
      normal,
      direction: suffix === "'" ? clockwise.negate() : clockwise,
      length: isWhole ? LONG_ARROW_LENGTH : ARROW_LENGTH,
    };
  });
};

// The corner in front is in the middle, as the letters are for that. The front is a little
// easier to see than the right side.
const LOOK_HEIGHT = 0.6;

const SKEWB_LOOKS = {
  right: { angle: 0.7 },
  left: { angle: -0.7 },
  farRight: { angle: 0.7 + Math.PI / 2 },
  farLeft: { angle: -0.7 - Math.PI / 2 },
  U: { angle: 0.6, height: 0.95 },
  D: { angle: 0.6, height: -0.75 },
  F: { angle: 0.3, height: 0.4 },
  L: { angle: -0.95, height: 0.4 },
  R: { angle: 1.1, height: 0.4 },
  B: { angle: Math.PI - 0.5, height: 0.4 },
};

const MIN_IN_SIGHT = 0.12;
const LABEL_DISTANCE = 0.3;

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

export const createSkewbShape = () => ({
  holder: new THREE.Group(),
  size: SKEWB_SIZE,
  looks: SKEWB_LOOKS,
  height: LOOK_HEIGHT,
  numSides: 4,
  // The colours have to be exactly right on every face, so no light is needed.
  material: new THREE.MeshBasicMaterial({ vertexColors: true }),
  isMove,
  makePieceGeometry,
  getSignPlaces,
  isInSight,
  getFrontSpot,
  placeArrows: placeSkewbArrows,
  findTouched,
  getTurn: getSkewbTurn,
});
