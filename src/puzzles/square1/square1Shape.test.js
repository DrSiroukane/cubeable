import * as THREE from "three";
import { describe, expect, it } from "vitest";
import {
  getSolvedSquare1,
  makeCube,
  parseMove,
  resolveTurn,
} from "./square1Moves.js";
import { createSquare1Shape, placeSquare1Arrows } from "./square1Shape.js";

const SIZE = { width: 360, height: 250 };
const DISTANCE = 15;

const shape = createSquare1Shape();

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

const PIECES = getSolvedSquare1();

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

// A little of a turn of a layer, the same way round.
const turnALittle = ([upper, lower], point) =>
  point
    .clone()
    .applyAxisAngle(
      new THREE.Vector3(0, 1, 0),
      0.05 * Math.sign(lower - upper)
    );

describe("the shape of a Square-1", () => {
  it("has a sticker for each colour of a piece, without broken points", () => {
    // Four faces with colours at the sides, and eight pieces above and below.
    expect(STICKERS).toHaveLength(8 * 3 + 8 * 2 + 6);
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
        // The smallest ones, at the round edges, are not exact.
        expect(normal.dot(a.clone().sub(middle))).toBeGreaterThan(-1e-4);
      }
    }
  });

  it("is as big as a cube", () => {
    const points = UI_PIECES.flatMap(getPoints);
    for (const axis of ["x", "y", "z"]) {
      const widest = Math.max(...points.map((point) => point[axis]));
      expect(widest).toBeGreaterThan(1.5);
      expect(widest).toBeLessThan(1.52);
    }
  });

  it("keeps the pieces of each layer in their layer", () => {
    for (const { id, layer } of PIECES) {
      const uiPiece = UI_PIECES.find(({ userData }) => userData === id);
      for (const { y } of getPoints(uiPiece)) {
        if (layer === "U") expect(y).toBeGreaterThan(0.48);
        if (layer === "D") expect(y).toBeLessThan(-0.48);
        if (layer === "M") expect(Math.abs(y)).toBeLessThan(0.52);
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
    expect(numTouched).toBeGreaterThanOrEqual(8);
  });

  it("misses beside the Square-1", () => {
    const [[, camera]] = CAMERAS;
    const corner = new THREE.Vector2(-0.95, 0.9);
    expect(shape.findTouched(camera, corner, UI_PIECES)).toBeNull();
  });

  it("has arrows that go along with the pieces", () => {
    for (const notation of ["(1,0)", "(-1,0)", "(0,1)", "(0,-1)", "/"]) {
      const move = parseMove(notation);
      const arrows = placeSquare1Arrows(move, PIECES);
      expect(arrows).toHaveLength(4);
      if (notation === "/") continue;
      for (const { position, direction } of arrows) {
        const moved = turnALittle(move.layers, position).sub(position);
        expect(moved.normalize().dot(direction)).toBeGreaterThan(0.95);
      }
    }
    // Up in front, on the right half.
    const [front] = placeSquare1Arrows({ id: "/" }, PIECES);
    expect(front.direction.y).toBeCloseTo(1);
    expect(front.position.x).toBeGreaterThan(0.5);
    expect(
      placeSquare1Arrows({ id: "(3,-3)", layers: [3, -3] }, PIECES)
    ).toHaveLength(8);
  });

  it("puts the arrows in front of the corners that stand out", () => {
    const pieces = makeCube("/");
    const [front] = placeSquare1Arrows(parseMove("(1,0)"), pieces);
    expect(front.position.z).toBeGreaterThan(1.55);
  });
});

describe("swipes on a Square-1", () => {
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
        const move = parseMove(resolveTurn(turn, PIECES));
        expect(move.findPieces(PIECES)).toContain(piece);
        if (turn === "/") continue;
        // The finger and the piece go the same way.
        const moved = turnALittle(move.layers, touched.point);
        const onFace = moved.sub(touched.point).projectOnPlane(touched.normal);
        const pixels = toPixels(camera, onFace.add(touched.point)).sub(
          toPixels(camera, touched.point)
        );
        expect(pixels.dot(swipe)).toBeGreaterThan(0);
      }
    }
  });

  it("make both layers and the right half turn from the usual view", () => {
    const [[, camera]] = CAMERAS;
    const find = (name, face, [x, y]) => {
      const { position } = STICKERS.find(
        (sticker) => sticker.piece.name === name && sticker.face === face
      );
      const touched = touch(camera, position);
      return shape.getTurn(camera, SIZE, touched, new THREE.Vector2(x, y));
    };
    expect(find("URF", "F", [-30, 0])).toBe("U");
    expect(find("URF", "F", [30, 0])).toBe("U'");
    expect(find("DRF", "F", [30, 0])).toBe("D");
    expect(find("DRF", "F", [-30, 0])).toBe("D'");
    expect(find("DRF", "F", [0, 30])).toBe("/");
    expect(find("URF", "F", [0, -30])).toBe("/");
    // Also on the side, and not when a finger goes along it.
    expect(find("DRF", "R", [0, 30])).toBe("/");
    expect(find("DRF", "R", [30, 12])).toBe("D");
    expect(find("RFB", "R", [0, -30])).toBe("/");
    expect(find("RFB", "R", [30, 12])).toBeNull();
    // The left half never turns over.
    expect(find("ULF", "F", [0, 30])).toBeNull();
  });
});
