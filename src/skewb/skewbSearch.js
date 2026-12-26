// Every position of a Skewb as two numbers: one for the corners and one for the centres.
// The corner that points at you never moves, so everything is seen from there, and there
// are 8748 x 360 positions. That is few enough to know all the turns between them.
import { parseMove } from "./skewbMoves.js";

export const SKEWB_TURNS = [..."RLUB"].flatMap((letter) => [
  letter,
  `${letter}'`,
]);

const FACES = [..."UDFBRL"];
const OPPOSITES = { U: "D", D: "U", F: "B", B: "F", R: "L", L: "R" };

// Which sticker of which place: the faces of the place, with that of the sticker first.
export const getSpot = (face, faces) =>
  face +
  faces
    .filter((one) => one !== face)
    .sort()
    .join("");

const CORNERS = [..."UD"].flatMap((one) =>
  [..."FB"].flatMap((two) => [..."RL"].map((three) => [one, two, three]))
);

// One sticker is enough to know where a piece is and how it is twisted.
const SOLVED_CORNERS = CORNERS.map(([first, ...others]) =>
  getSpot(first, [first, ...others])
);

const NORMALS = {
  ...{ U: [0, 1, 0], D: [0, -1, 0], R: [1, 0, 0] },
  ...{ L: [-1, 0, 0], F: [0, 0, 1], B: [0, 0, -1] },
};

// Where each sticker goes with a turn. One that the turn does not move is not there.
export const makeSpotsAfter = (move) => {
  const { turnFace, coordsList } = parseMove(move);
  const isMoved = (faces) => {
    const place = [0, 1, 2].map((axis) =>
      faces.reduce((sum, face) => sum + NORMALS[face][axis], 0)
    );
    return coordsList.some((coords) => coords.join() === place.join());
  };
  return new Map(
    [...CORNERS, ...FACES.map((face) => [face])]
      .filter(isMoved)
      .flatMap((faces) =>
        faces.map((face) => [
          getSpot(face, faces),
          getSpot(
            turnFace[face],
            faces.map((one) => turnFace[one])
          ),
        ])
      )
  );
};

const NUM_TURNS = SKEWB_TURNS.length;

// Numbers all the positions of these pieces that turns can reach, from the solved one on,
// and writes down where each turn leads.
const explore = (solved, spotsAfter) => {
  const numbers = new Map([[solved.join(), 0]]);
  const positions = [solved];
  const next = [];
  for (let from = 0; from < positions.length; from++) {
    for (const after of spotsAfter) {
      const spots = positions[from].map((spot) => after.get(spot) ?? spot);
      const key = spots.join();
      if (!numbers.has(key)) {
        numbers.set(key, positions.length);
        positions.push(spots);
      }
      next.push(numbers.get(key));
    }
  }
  return { numbers, next };
};

let tables = null;

const getTables = () => {
  if (!tables) {
    const spotsAfter = SKEWB_TURNS.map(makeSpotsAfter);
    tables = {
      corners: explore(SOLVED_CORNERS, spotsAfter),
      centres: explore(FACES, spotsAfter),
    };
  }
  return tables;
};

const isAtFront = (stickers) =>
  Object.values(stickers).sort().join("") === "FRU";

// The number of a position, or null if no turns lead there.
// view: { [name]: { [colour]: face } }, as viewStickers gives it.
export const readSkewbPosition = (view) => {
  const front = Object.values(view).find(isAtFront);
  // The colours as if that corner were right.
  const names = Object.fromEntries(
    Object.entries(front).flatMap(([colour, face]) => [
      [colour, face],
      [OPPOSITES[colour], OPPOSITES[face]],
    ])
  );
  const spots = new Map();
  Object.values(view).forEach((stickers) => {
    const faces = Object.values(stickers);
    Object.entries(stickers).forEach(([colour, face]) => {
      const piece = Object.keys(stickers).map((one) => names[one]);
      spots.set(getSpot(names[colour], piece), getSpot(face, faces));
    });
  });
  const { corners, centres } = getTables();
  const find = ({ numbers }, solved) =>
    numbers.get(solved.map((spot) => spots.get(spot)).join());
  const corner = find(corners, SOLVED_CORNERS);
  const centre = find(centres, FACES);
  return corner === undefined || centre === undefined
    ? null
    : corner * centres.numbers.size + centre;
};

export const countPositions = () => {
  const { corners, centres } = getTables();
  return corners.numbers.size * centres.numbers.size;
};

export const getNext = (position, turn) => {
  const { corners, centres } = getTables();
  const numCentres = centres.numbers.size;
  const centre = position % numCentres;
  const corner = (position - centre) / numCentres;
  return (
    corners.next[corner * NUM_TURNS + turn] * numCentres +
    centres.next[centre * NUM_TURNS + turn]
  );
};

// Every position that so many turns can reach, with the turn that led there and from
// where. It stops as soon as isEnd finds one.
export const spread = (start, numTurns, isEnd = () => false) => {
  const came = new Map([[start, null]]);
  if (isEnd(start)) return { came, end: start };
  let last = [start];
  for (let count = 0; count < numTurns; count++) {
    const reached = [];
    for (const position of last) {
      for (let turn = 0; turn < NUM_TURNS; turn++) {
        const next = getNext(position, turn);
        if (came.has(next)) continue;
        came.set(next, { turn, from: position });
        if (isEnd(next)) return { came, end: next };
        reached.push(next);
      }
    }
    last = reached;
  }
  return { came, end: null };
};

// The turns from the start of a spread to this position.
export const listTurns = (came, position) => {
  const turns = [];
  for (let step = came.get(position); step; step = came.get(step.from)) {
    turns.unshift(step.turn);
  }
  return turns;
};
