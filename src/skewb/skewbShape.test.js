import * as THREE from "three";
import { describe, expect, it } from "vitest";
import { SKEWB_CORNERS, getSolvedSkewb, parseAlgorithm } from "./skewbMoves.js";
import { createSkewbShape, placeSkewbArrows } from "./skewbShape.js";

const SIZE = { width: 360, height: 250 };
const DISTANCE = 13;

const shape = createSkewbShape();

const makeCamera = ({ angle, height = shape.height }) => {
  const camera = new THREE.PerspectiveCamera(
    34,
    SIZE.width / SIZE.height,
    1,
    100
  );
  camera.position.set(
    DISTANCE * Math.cos(height) * Math.sin(angle),
    DISTANCE * Math.sin(height),
    DISTANCE * Math.cos(height) * Math.cos(angle)
  );
  camera.lookAt(0, 0, 0);
  camera.updateMatrixWorld();
  camera.updateProjectionMatrix();
  return camera;
};

const CAMERAS = Object.entries(shape.looks).map(([side, look]) => [
  side,
  makeCamera(look),
]);

const PIECES = getSolvedSkewb();

// Like the 3D app has them, in the solved position.
const UI_PIECES = PIECES.map((piece) => {
  const geometry = shape.makePieceGeometry(piece, () => new THREE.Color());
  const mesh = new THREE.Mesh(geometry, shape.material);
  mesh.userData = piece.id;
  shape.holder.add(mesh);
  return mesh;
});

const STICKERS = PIECES.flatMap((piece) =>
  Object.entries(shape.getSignPlaces(piece)).map(([name, { position }]) => ({
    piece,
    face: piece.faces[name],
    position,
  }))
);

const toPixels = (camera, point) => {
  const { x, y } = point.clone().project(camera);
  return new THREE.Vector2((x * SIZE.width) / 2, (y * SIZE.height) / 2);
};

const touch = (camera, point) => {
  const { x, y } = point.clone().project(camera);
  return shape.findTouched(camera, new THREE.Vector2(x, y), UI_PIECES);
};

const getPoints = ({ geometry }) => {
  const { array } = geometry.getAttribute("position");
  return Array.from({ length: array.length / 3 }, (_, index) =>
    new THREE.Vector3().fromArray(array, index * 3)
  );
};

// A little of a turn, the same way round.
const turnALittle = (notation, point) => {
  const [letter, suffix] = notation;
  const axis = new THREE.Vector3(...SKEWB_CORNERS[letter]).normalize();
  return point.clone().applyAxisAngle(axis, suffix ? 0.05 : -0.05);
};

describe("the shape of a Skewb", () => {
  it("has a sticker for each colour of a piece, without broken points", () => {
    expect(STICKERS).toHaveLength(30);
    for (const uiPiece of UI_PIECES) {
      for (const point of getPoints(uiPiece)) {
        expect(point.toArray().every(Number.isFinite)).toBe(true);
      }
    }
  });

  it("shows the outer side of every triangle", () => {
    for (const uiPiece of UI_PIECES) {
      const points = getPoints(uiPiece);
      const middle = points
        .reduce((sum, point) => sum.add(point), new THREE.Vector3())
        .divideScalar(points.length);
      for (let index = 0; index < points.length; index += 3) {
        const [a, b, c] = points.slice(index, index + 3);
        const normal = b.clone().sub(a).cross(c.clone().sub(a));
        expect(normal.dot(a.clone().sub(middle))).toBeGreaterThan(-1e-9);
      }
    }
  });

  it("is as big as a cube, with round corners", () => {
    const points = UI_PIECES.flatMap(getPoints);
    const widest = Math.max(...points.map(({ x }) => x));
    expect(widest).toBeGreaterThan(1.5);
    expect(widest).toBeLessThan(1.52);
    const farthest = Math.max(...points.map((point) => point.length()));
    expect(farthest).toBeLessThan(1.5 * Math.sqrt(3) - 0.04);
  });

  it("does not let one piece go into another one", () => {
    // Every point of a corner stays on its own side of the cuts.
    for (const { x, y, z, id } of PIECES.slice(0, 8)) {
      const corner = new THREE.Vector3(x, y, z);
      const [first, second, third] = [
        new THREE.Vector3(-x, y, z),
        new THREE.Vector3(x, -y, z),
        new THREE.Vector3(x, y, -z),
      ];
      const uiPiece = UI_PIECES.find(({ userData }) => userData === id);
      for (const point of getPoints(uiPiece)) {
        for (const cut of [corner, first, second, third]) {
          expect(point.dot(cut)).toBeGreaterThan(-0.02);
        }
      }
    }
  });

  it.each(CAMERAS)("fits in the picture: %s", (_, camera) => {
    for (const { position } of STICKERS) {
      const { x, y } = position.clone().project(camera);
      expect(Math.abs(x)).toBeLessThan(1);
      expect(Math.abs(y)).toBeLessThan(1);
    }
  });

  it.each(CAMERAS)("knows what is under a finger: %s", (_, camera) => {
    let numTouched = 0;
    for (const { piece, face, position } of STICKERS) {
      const touched = touch(camera, position);
      // The ones at the back have another piece before them.
      if (!touched || touched.point.distanceTo(position) > 0.05) continue;
      expect(touched).toMatchObject({ id: piece.id, face });
      numTouched++;
    }
    expect(numTouched).toBeGreaterThanOrEqual(10);
  });

  it("misses beside the Skewb", () => {
    const [[, camera]] = CAMERAS;
    const corner = new THREE.Vector2(-0.95, 0.9);
    expect(shape.findTouched(camera, corner, UI_PIECES)).toBeNull();
  });

  it("has an arrow on each side that turns along, the right way round", () => {
    for (const notation of ["U", "L'", "R", "B'"]) {
      const arrows = placeSkewbArrows({ id: notation });
      expect(arrows).toHaveLength(3);
      for (const { position, direction } of arrows) {
        const moved = turnALittle(notation, position).sub(position);
        expect(moved.normalize().dot(direction)).toBeGreaterThan(0.95);
      }
    }
    for (const id of ["x", "y'", "z2"]) {
      expect(placeSkewbArrows({ id })).toHaveLength(4);
    }
    // From the front to the left.
    const [front] = placeSkewbArrows({ id: "y" }).filter(
      ({ normal }) => normal.z === 1
    );
    expect(front.direction.x).toBeCloseTo(-1);
  });
});

describe("swipes on a Skewb", () => {
  it.each(CAMERAS)("turn what is under the finger along: %s", (_, camera) => {
    for (const { piece, position } of STICKERS) {
      const touched = touch(camera, position);
      if (!touched || touched.point.distanceTo(position) > 0.05) continue;
      for (let angle = 0; angle < 360; angle += 15) {
        const swipe = new THREE.Vector2(30, 0).rotateAround(
          new THREE.Vector2(),
          (angle * Math.PI) / 180
        );
        const turn = shape.getTurn(camera, SIZE, touched, swipe);
        if (!turn) continue;
        const [move] = parseAlgorithm(turn);
        expect(
          move.coordsList.some(
            ([x, y, z]) => x === piece.x && y === piece.y && z === piece.z
          )
        ).toBe(true);
      }
    }
  });

  it("make a turn to the side and up or down on a big square", () => {
    const [[, camera]] = CAMERAS;
    for (const { piece, position } of STICKERS) {
      const isCentre = Object.keys(piece.faces).length === 1;
      if (!isCentre || Math.min(piece.x, piece.y, piece.z) < 0) continue;
      const touched = touch(camera, position);
      for (const [x, y] of [
        [30, 0],
        [-30, 0],
        [0, 30],
        [0, -30],
      ]) {
        const swipe = new THREE.Vector2(x, y);
        const turn = shape.getTurn(camera, SIZE, touched, swipe);
        if (!turn) continue;
        const moved = toPixels(camera, turnALittle(turn, touched.point)).sub(
          toPixels(camera, touched.point)
        );
        expect(moved.dot(swipe)).toBeGreaterThan(0);
      }
    }
  });
});
