// A sign for each colour, for people who mix some of them up. They are shapes and not
// letters, so that they are the same in every language. A quarter turn of a sticker
// never makes one look like another. Points are between -1 and 1, and y goes up.

const around = (count, getRadius, start = Math.PI / 2) =>
  Array.from({ length: count }, (_, index) => {
    const angle = start + (index * 2 * Math.PI) / count;
    const radius = getRadius(index);
    return [radius * Math.cos(angle), radius * Math.sin(angle)];
  });

const ARM = 0.3;
const PLUS = [
  [-ARM, 1],
  [ARM, 1],
  [ARM, ARM],
  [1, ARM],
  [1, -ARM],
  [ARM, -ARM],
  [ARM, -1],
  [-ARM, -1],
  [-ARM, -ARM],
  [-1, -ARM],
  [-1, ARM],
  [-ARM, ARM],
];

// Two lines that meet at a point below.
const CHEVRON = [
  [-0.95, 0.7],
  [-0.48, 0.7],
  [0, -0.1],
  [0.48, 0.7],
  [0.95, 0.7],
  [0, -0.9],
];

const BAR = [
  [-1.1, 0.32],
  [1.1, 0.32],
  [1.1, -0.32],
  [-1.1, -0.32],
];

const HOURGLASS = [
  [-0.75, 0.9],
  [0.75, 0.9],
  [0.12, 0],
  [0.75, -0.9],
  [-0.75, -0.9],
  [-0.12, 0],
];

// Between two circles.
const makeArc = (count, radius, x, from, to) =>
  Array.from({ length: count + 1 }, (_, index) => {
    const angle = from + ((to - from) * index) / count;
    return [x + radius * Math.cos(angle), radius * Math.sin(angle)];
  });

const MOON = [
  ...makeArc(16, 1, -0.1, 0.9, 2 * Math.PI - 0.9),
  ...makeArc(12, 0.8, 0.45, 2 * Math.PI - 1.65, 1.65),
];

const LEAF = [
  ...makeArc(12, 1.35, -0.95, -0.79, 0.79),
  ...makeArc(12, 1.35, 0.95, Math.PI - 0.79, Math.PI + 0.79),
];

const HEART = Array.from({ length: 28 }, (_, index) => {
  const angle = (index * 2 * Math.PI) / 28;
  const height =
    13 * Math.cos(angle) -
    5 * Math.cos(2 * angle) -
    2 * Math.cos(3 * angle) -
    Math.cos(4 * angle);
  return [Math.sin(angle) ** 3, (height + 2) / 16];
});

const DARK = "#16202c";
const LIGHT = "#ffffff";

// By the letter of the colour in the cube of the lessons, where yellow is on top.
export const SIGNS = {
  U: { colour: "yellow", ink: DARK, points: around(24, () => 0.75) },
  D: {
    colour: "white",
    ink: DARK,
    points: around(24, () => 0.9),
    hole: around(24, () => 0.5),
  },
  F: { colour: "green", ink: LIGHT, points: around(3, () => 1.1) },
  B: {
    colour: "blue",
    ink: LIGHT,
    points: around(4, () => 1.1, Math.PI / 4),
  },
  R: { colour: "orange", ink: DARK, points: PLUS },
  L: {
    colour: "red",
    ink: LIGHT,
    points: around(10, (index) => (index % 2 ? 0.48 : 1.15)),
  },
  // Only a Megaminx has these.
  grey: { colour: "grey", ink: DARK, points: BAR },
  pink: { colour: "pink", ink: DARK, points: HEART },
  cream: { colour: "cream", ink: DARK, points: MOON },
  lightBlue: { colour: "light blue", ink: DARK, points: CHEVRON },
  lightGreen: { colour: "light green", ink: DARK, points: LEAF },
  purple: { colour: "purple", ink: LIGHT, points: HOURGLASS },
};

const toPath = (points) =>
  `M${points.map(([x, y]) => `${x.toFixed(3)},${(-y).toFixed(3)}`).join("L")}Z`;

export const getSignPath = (letter) => {
  const { points, hole } = SIGNS[letter];
  return toPath(points) + (hole ? toPath(hole) : "");
};
