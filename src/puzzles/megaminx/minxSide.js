// From where a Megaminx is seen best, for some moves and the pieces that they are about. It has
// more sides than a cube, so more of them are hidden.
import { getMinxFaces, sortSides } from "./minxMoves.js";
import { NAMES_OF_SIDES } from "./minxTurns.js";

// What can be seen from each place of the camera. The first ones are preferred.
const LOOKS = [
  { side: "right", visible: "UFRHJ" },
  { side: "left", visible: "UFLJH" },
  { side: "farRight", visible: "URCHK" },
  { side: "farLeft", visible: "ULGJN" },
];

// The gaps just above the white side, between the two sides below the front. Both of these
// sides matter then, so nothing is better than looking straight at them.
const GAPS_BELOW = ["DHJ", "HJ"];

const HIDDEN_LAYER_WEIGHT = 0.5;

const getPart = (list, isTrue) =>
  list.length === 0 ? 0 : list.filter(isTrue).length / list.length;

// Gives null if it does not matter.
export const findBestMinxSide = ({ moves, ids, cube, endCube }) => {
  const cubes = /[xyz]/.test(moves) ? [endCube] : [cube, endCube];
  const places = cubes.flatMap((each) =>
    each
      .filter(({ id }) => ids.includes(id))
      .map((piece) => Object.values(getMinxFaces(piece)))
  );
  const isGapBelow = places.some((faces) =>
    GAPS_BELOW.includes(sortSides(faces))
  );
  if (isGapBelow) return "middle";
  const names = moves
    .split(" ")
    .filter((notation) => /^[A-Z]/.test(notation))
    .map((notation) => notation.replace(/[2'+-]+$/, ""));
  const costs = LOOKS.map(({ side, visible }) => {
    const seen = [...visible].map((letter) => NAMES_OF_SIDES[letter]);
    return {
      side,
      cost:
        getPart(
          places,
          (faces) => !faces.some((one) => visible.includes(one))
        ) +
        HIDDEN_LAYER_WEIGHT * getPart(names, (name) => !seen.includes(name)),
    };
  });
  const [right, left] = costs;
  const best = costs.reduce((one, other) =>
    other.cost < one.cost - 0.1 ? other : one
  );
  return best === right && left.cost - right.cost < 0.1 ? null : best.side;
};
