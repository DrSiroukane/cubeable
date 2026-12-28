import * as THREE from "three";
import { describe, expect, it } from "vitest";
import {
  getMinxFaces,
  getSolvedMinx,
  makeCube,
  parseMove,
} from "./minxMoves.js";
import { createMinxShape, getMinxTurn, placeMinxArrows } from "./minxShape.js";
import { MINX_NORMALS, MINX_SIDES, NAMES_OF_SIDES } from "./minxTurns.js";

const SIZE = { width: 360, height: 250 };
const DISTANCE = 13;
const RADIUS = 1.72;

const shape = createMinxShape();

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

const PIECES = getSolvedMinx();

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
    side: name,
    position,
  }))
);

const getNormal = (side) => new THREE.Vector3(...MINX_NORMALS[side]);

const getPoints = ({ geometry }) => {
  const { array } = geometry.getAttribute("position");
  return Array.from({ length: array.length / 3 }, (_, index) =>
    new THREE.Vector3().fromArray(array, index * 3)
  );
};

const toPixels = (camera, point) => {
  const { x, y } = point.clone().project(camera);
  return new THREE.Vector2((x * SIZE.width) / 2, (y * SIZE.height) / 2);
};

const touch = (camera, point) => {
  const { x, y } = point.clone().project(camera);
  return shape.findTouched(camera, new THREE.Vector2(x, y), UI_PIECES);
};

// The stickers that nothing covers, with what is touched there.
const findTouchable = (camera) =>
  STICKERS.flatMap((sticker) => {
    const touched = touch(camera, sticker.position);
    if (!touched || touched.point.distanceTo(sticker.position) > 0.05)
      return [];
    return { ...sticker, touched };
  });

const getSideOfTurn = (notation) =>
  MINX_SIDES.find((side) => NAMES_OF_SIDES[side] === parseMove(notation).name);

// A little of a turn, the same way round.
const turnALittle = (side, isBackwards, point) =>
  point.clone().applyAxisAngle(getNormal(side), isBackwards ? 0.05 : -0.05);

describe("the shape of a Megaminx", () => {
  it("has a sticker for each colour of a piece, without broken points", () => {
    expect(STICKERS).toHaveLength(132);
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
      let numWrong = 0;
      for (let index = 0; index < points.length; index += 3) {
        const [a, b, c] = points.slice(index, index + 3);
        const normal = b.clone().sub(a).cross(c.clone().sub(a));
        if (normal.dot(a.clone().sub(middle)) < -1e-9) numWrong++;
      }
      expect(numWrong).toBe(0);
    }
  });

  it("has twelve flat sides, all as far from the middle", () => {
    const points = UI_PIECES.flatMap(getPoints);
    for (const side of MINX_SIDES) {
      const normal = getNormal(side);
      const farthest = points.reduce(
        (max, point) => Math.max(max, point.dot(normal)),
        0
      );
      expect(farthest).toBeGreaterThan(RADIUS - 0.01);
      expect(farthest).toBeLessThan(RADIUS + 0.03);
    }
  });

  it("does not let one piece go into another one", () => {
    // Every point stays on its own side of the twelve cuts.
    const cut = 0.71 * RADIUS;
    for (const piece of PIECES) {
      const uiPiece = UI_PIECES.find(({ userData }) => userData === piece.id);
      const own = Object.values(getMinxFaces(piece));
      const points = getPoints(uiPiece);
      for (const side of MINX_SIDES) {
        const normal = getNormal(side);
        const distances = points.map((point) => point.dot(normal));
        if (own.includes(side)) {
          expect(Math.min(...distances)).toBeGreaterThan(cut - 0.02);
        } else {
          expect(Math.max(...distances)).toBeLessThan(cut + 0.02);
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
    const touchable = findTouchable(camera);
    // At least three whole sides.
    expect(touchable.length).toBeGreaterThanOrEqual(33);
    for (const { piece, side, touched } of touchable) {
      expect(touched).toMatchObject({ id: piece.id, face: side });
    }
  });

  it("misses beside the Megaminx", () => {
    const [[, camera]] = CAMERAS;
    const corner = new THREE.Vector2(-0.95, 0.9);
    expect(shape.findTouched(camera, corner, UI_PIECES)).toBeNull();
  });

  it("has an arrow on each side that turns along, the right way round", () => {
    for (const side of MINX_SIDES) {
      for (const suffix of ["", "'"]) {
        const arrows = placeMinxArrows({
          id: `${NAMES_OF_SIDES[side]}${suffix}`,
        });
        expect(arrows).toHaveLength(5);
        for (const { position, direction } of arrows) {
          const moved = turnALittle(side, suffix, position).sub(position);
          expect(moved.normalize().dot(direction)).toBeGreaterThan(0.95);
        }
      }
    }
    for (const [id, side, isBackwards] of [
      ["y", "U", false],
      ["x'", "R", true],
      // The turns of a scramble leave the left side and the top.
      ["R++", "L", true],
      ["D--", "U", false],
    ]) {
      const arrows = placeMinxArrows({ id });
      expect(arrows.length).toBeGreaterThanOrEqual(5);
      for (const { position, direction } of arrows) {
        const moved = turnALittle(side, isBackwards, position).sub(position);
        expect([id, moved.normalize().dot(direction) > 0.9]).toEqual([
          id,
          true,
        ]);
      }
    }
  });
});

describe("swipes on a Megaminx", () => {
  it.each(CAMERAS)("turn what is under the finger along: %s", (_, camera) => {
    let numTurns = 0;
    for (const { piece, touched } of findTouchable(camera)) {
      for (let angle = 0; angle < 360; angle += 30) {
        const swipe = new THREE.Vector2(30, 0).rotateAround(
          new THREE.Vector2(),
          (angle * Math.PI) / 180
        );
        const turn = getMinxTurn(camera, SIZE, touched, swipe);
        if (!turn) continue;
        numTurns++;
        const side = getSideOfTurn(turn);
        const isBackwards = turn.endsWith("'");
        // The row turns around, so its middle shows best where it goes.
        const along = getNormal(touched.face)
          .cross(getNormal(side))
          .normalize();
        const middle = touched.point
          .clone()
          .addScaledVector(along, -touched.point.dot(along));
        const moved = toPixels(
          camera,
          turnALittle(side, isBackwards, middle)
        ).sub(toPixels(camera, middle));
        expect(moved.dot(swipe)).toBeGreaterThan(0);
        // A centre does not turn along, so there it is only the nearest layer.
        const names = Object.keys(piece.faces);
        if (names.length === 1) continue;
        expect(names).toContain(side);
      }
    }
    expect(numTurns).toBeGreaterThan(100);
  });

  it("are the turns that the pieces make", () => {
    // The corner at the front, on the top right, goes to the top left with F'.
    const [, camera] = CAMERAS.find(([side]) => side === "F");
    const { touched } = findTouchable(camera).find(
      ({ piece, side }) =>
        side === "R" && Object.keys(piece.faces).sort().join("") === "FRU"
    );
    const turns = new Set(
      [0, 60, 120, 180, 240, 300].map((angle) =>
        getMinxTurn(
          camera,
          SIZE,
          touched,
          new THREE.Vector2(30, 0).rotateAround(
            new THREE.Vector2(),
            (angle * Math.PI) / 180
          )
        )
      )
    );
    turns.delete(null);
    expect([...turns].every((turn) => /^[UF]'?$/.test(turn))).toBe(true);
    expect(turns.size).toBeGreaterThanOrEqual(3);
    expect(makeCube([...turns].join(" "))).toHaveLength(62);
  });
});
