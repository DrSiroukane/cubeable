// Makes the pieces of a Skewb or a Square-1: blocks with flat sides and round edges, and
// stickers with round corners, as triangles. The gaps are as wide as those of a cube and of a pyramid.
import * as THREE from "three";

// How far the flat part of each side is from its edges, where two sides meet at a right
// angle.
export const RIM = 0.075;

const ROUNDING = 0.12;
const STEPS_OF_ROUNDING = 5;
export const ABOVE_BODY = 0.012;

// A very little bigger than its place, so that no light comes through between two pieces.
const GROWTH = 0.003;

// The lights around a cube make the round edges of its pieces a little brighter than the
// flat sides. Here that is a part of the colours.
const MAX_BRIGHTNESS = 1.5;

const getMiddle = (points) =>
  points
    .reduce((sum, point) => sum.add(point), new THREE.Vector3())
    .divideScalar(points.length);

const getNormal = ([a, b, c]) =>
  b.clone().sub(a).cross(c.clone().sub(a)).normalize();

// The corners of a side in the order that shows them from outside.
const orderFromOutside = (corners, normal) => {
  const middle = getMiddle(corners);
  const right = corners[0].clone().sub(middle).normalize();
  const up = normal.clone().cross(right);
  const getAngle = (corner) => {
    const outwards = corner.clone().sub(middle);
    return Math.atan2(outwards.dot(up), outwards.dot(right));
  };
  return [...corners].sort((one, other) => getAngle(one) - getAngle(other));
};

// Some directions from one to another one.
const makeArc = (from, to) =>
  Array.from({ length: STEPS_OF_ROUNDING + 1 }, (_, step) =>
    from
      .clone()
      .lerp(to, step / STEPS_OF_ROUNDING)
      .normalize()
  );

// The two triangles between four points.
const fill = (a, b, c, d) => [a, b, c, b, d, c];

// The triangles of a flat shape around its first corner.
const fan = (corners) =>
  corners
    .slice(1, -1)
    .flatMap((corner, index) => [corners[0], corner, corners[index + 2]]);

// Where the point goes when all the sides that meet there move inwards this far. More than
// three sides still meet in one point on these pieces.
const moveInwards = (point, normals, distance) => {
  const [a, b, c] = normals;
  const matrix = new THREE.Matrix3()
    .set(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z)
    .invert();
  const inwards = new THREE.Vector3(1, 1, 1).multiplyScalar(-distance);
  return point.clone().add(inwards.applyMatrix3(matrix));
};

const getBrightness = (normal, sides) =>
  Math.min(
    MAX_BRIGHTNESS,
    1 / Math.max(...sides.map((side) => normal.dot(side.normal)))
  );

// points: the corners of the piece. sides: which of them are on each side. It gives
// triangles of { point, brightness }: a smaller piece inside, with a ball that rolls over
// it.
export const makeBody = (points, sides) => {
  const middle = getMiddle(points);
  const flatSides = sides.map((indexes) => {
    const corners = indexes.map((index) => points[index]);
    const normal = getNormal(corners);
    if (getMiddle(corners).sub(middle).dot(normal) < 0) normal.negate();
    return { corners: orderFromOutside(corners, normal), normal };
  });
  const getNormalsAt = (point) =>
    flatSides
      .filter(({ corners }) => corners.includes(point))
      .map(({ normal }) => normal);
  const insides = new Map(
    points.map((point) => [
      point,
      moveInwards(point, getNormalsAt(point), RIM - GROWTH),
    ])
  );
  const place = (point, normal) => ({
    point: insides.get(point).clone().addScaledVector(normal, RIM),
    brightness: getBrightness(normal, flatSides),
  });

  const flat = flatSides.flatMap(({ corners, normal }) =>
    fan(corners).map((corner) => place(corner, normal))
  );
  const edges = flatSides.flatMap((left) =>
    left.corners.flatMap((from, index) => {
      const to = left.corners[(index + 1) % left.corners.length];
      // The other side goes along the same edge in the other direction.
      const right = flatSides.find(({ corners }) => {
        const start = corners.indexOf(to);
        return start >= 0 && corners[(start + 1) % corners.length] === from;
      });
      if (flatSides.indexOf(right) < flatSides.indexOf(left)) return [];
      const arc = makeArc(left.normal, right.normal);
      return arc
        .slice(1)
        .flatMap((normal, step) =>
          fill(
            place(to, arc[step]),
            place(from, arc[step]),
            place(to, normal),
            place(from, normal)
          )
        );
    })
  );
  const corners = points.flatMap((point) => {
    const normals = getNormalsAt(point);
    const outwards = getMiddle(normals).normalize();
    const around = orderFromOutside(normals, outwards);
    return around.flatMap((normal, index) => {
      const outline = makeArc(normal, around[(index + 1) % around.length]);
      const rays = outline.map((end) => makeArc(outwards, end));
      return rays
        .slice(1)
        .flatMap((ray, number) =>
          ray
            .slice(1)
            .flatMap((end, step) =>
              fill(
                place(point, rays[number][step]),
                place(point, rays[number][step + 1]),
                place(point, ray[step]),
                place(point, end)
              )
            )
        );
    });
  });
  return [...flat, ...edges, ...corners];
};

// A flat shape with round corners, a little above the side.
export const makeSticker = (shape, normal) => {
  const corners = orderFromOutside(shape, normal).map((corner) =>
    corner.clone().addScaledVector(normal, ABOVE_BODY)
  );
  const getSideNormal = (from, to) =>
    to.clone().sub(from).cross(normal).normalize();
  const outline = corners.flatMap((corner, index) => {
    const before = corners.at(index - 1);
    const after = corners[(index + 1) % corners.length];
    const from = getSideNormal(before, corner);
    const to = getSideNormal(corner, after);
    // The rounding begins where both sides are this far away.
    const outwards = from.clone().add(to).normalize();
    const inner = corner
      .clone()
      .addScaledVector(outwards, -(RIM + ROUNDING) / outwards.dot(to));
    return makeArc(from, to).map((direction) =>
      inner.clone().addScaledVector(direction, ROUNDING)
    );
  });
  const center = getMiddle(outline);
  return outline.flatMap((point, index) => [
    center,
    point,
    outline[(index + 1) % outline.length],
  ]);
};

// A whole piece in its colours. getColor: of a sticker by its letter, or of the body for "-".
export const makeGeometry = ({ body, stickers }, faces, getColor) => {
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
