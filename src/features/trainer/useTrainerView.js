// Which case comes next. It is outside of the 3D view, as going from a cube to a pyramid
// or a Skewb takes a new one of those.
import { useState } from "react";
import { getProgress } from "../../lessons/progress";
import {
  ALL_CASES,
  findPairsToTrain,
  findSetupsToTrain,
  makeTrainerCube,
  pickCase,
} from "./trainerCases";
import {
  getChosenCases,
  getFirstLetters,
  getSetupLetters,
  getTrainerState,
} from "./trainerResults";
import { readDueCases } from "./useReviews";

// What is no cube has a name in place of its size.
export const isOwnShape = (cubeSize) => typeof cubeSize === "string";

const findShape = ({ cubeSize }) => (isOwnShape(cubeSize) ? cubeSize : null);

const findCase = (id) => ALL_CASES.find((other) => other.id === id);

// A review can have cases of two cubes. Stay with one of them as long as there is
// another case of it.
const preferSameCube = (ids, previousCase) => {
  if (!previousCase) return ids;
  const sameCube = ids.filter(
    (id) => findCase(id).cubeSize === previousCase.cubeSize
  );
  return sameCube.some((id) => id !== previousCase.id) ? sameCube : ids;
};

const FIND_CASES = {
  chosen: () => getChosenCases(getProgress().doneSteps),
  review: readDueCases,
  setups: () => {
    const { setupKind, results } = getTrainerState();
    return findSetupsToTrain(setupKind, getSetupLetters(), results);
  },
};

const findCases = (source) =>
  FIND_CASES[source]?.() ??
  findPairsToTrain(source, getFirstLetters(source), getTrainerState().results);

// Gives null when every review of today is done.
export const makeView = (source, previousCase) => {
  const { results } = getTrainerState();
  const ids = findCases(source);
  if (ids.length === 0) return null;
  const trainerCase = pickCase(
    preferSameCube(ids, previousCase),
    results,
    previousCase?.id
  );
  return {
    trainerCase,
    cube: makeTrainerCube(trainerCase),
    isShowingMoves: false,
    hadHelp: false,
  };
};

// source: "chosen" for the cases that the learner chose, "review" for those of today,
// "setups" for one letter at a time, or the kind of the letters for two of them at once.
export const useTrainerView = (source) => {
  const [view, setView] = useState(() => makeView(source));
  const [lastShape, setLastShape] = useState(null);
  // When nothing is left to do, the last one stays.
  const shape = view ? findShape(view.trainerCase) : lastShape;
  if (shape !== lastShape) setLastShape(shape);
  return { view, setView, source, shape };
};
