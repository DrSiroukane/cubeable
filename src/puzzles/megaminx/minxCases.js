// What a case of the last layer looks like, for the words about it.
import { invertAlgorithm, makeCube, sortSides, viewMinx } from "./minxMoves.js";
import { GREY_FACE, TOP_CORNERS } from "./minxStages.js";

// From the front on the right, clockwise from above.
const PLACES = ["URF", "ULF", "ULG", "UCG", "URC"];

// The corners whose grey sticker does not look up, and where it looks:
// [{ place: "URF", side: "F" }, ...].
const findGreySides = (algorithm) => {
  const view = viewMinx(makeCube(invertAlgorithm(algorithm)));
  const corners = TOP_CORNERS.map((name) => ({
    place: sortSides(Object.values(view[name])),
    side: view[name].U,
  }));
  return PLACES.map((place) =>
    corners.find((corner) => corner.place === place)
  ).filter(({ side }) => side !== "U");
};

export const GREY_SIDES = Object.fromEntries(
  Object.entries(GREY_FACE).map(([name, algorithm]) => [
    name,
    findGreySides(algorithm),
  ])
);

const NAMES = Object.keys(GREY_FACE);

// { "minxFace/two1": ..., ... }. getName: gets how many corners are wrong, and which one of
// these cases it is.
export const nameFaceCases = (getName) =>
  Object.fromEntries(
    NAMES.map((name) => [
      `minxFace/${name}`,
      getName(GREY_SIDES[name].length, Number(name.slice(-1))),
    ])
  );

// The steps of the lessons about them. getStep: gets the same, and the corners.
export const makeFaceSteps = (getStep) =>
  Object.fromEntries(
    NAMES.map((name) => [
      name,
      getStep(
        GREY_SIDES[name].length,
        Number(name.slice(-1)),
        GREY_SIDES[name]
      ),
    ])
  );
