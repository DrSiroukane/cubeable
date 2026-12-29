// Remembers in the browser which cases the learner trains, and how well.
import { createSavedState } from "../../storage/savedState.js";
import {
  MAX_LEVEL,
  SETUP_KINDS,
  TRAINER_SIZES,
  getDefaultCases,
  isOfSize,
} from "./trainerCases.js";

// The cube to train, and the chosen cases of each cube. Pairs of letters are chosen by
// their first letters, for each kind of piece. The setup moves have one kind at a time.
const EMPTY = {
  cubeSize: 3,
  chosenCases: {},
  firstLetters: {},
  setupKind: SETUP_KINDS[0],
  setupLetters: {},
  results: {},
};
const FIRST_LETTERS = { corners: "C", m2: "A" };

const isObject = (value) => typeof value === "object" && value !== null;

const isResult = (result) =>
  isObject(result) &&
  Number.isInteger(result.level) &&
  result.level >= 0 &&
  result.level <= MAX_LEVEL &&
  (result.best === null || Number.isFinite(result.best));

// It was a list before there were cases of other cubes than the 3x3.
const parseChosenCases = (chosenCases) =>
  Object.fromEntries(
    Object.entries(
      Array.isArray(chosenCases) ? { 3: chosenCases } : (chosenCases ?? {})
    )
      .map(([key, ids]) => [
        TRAINER_SIZES.find((size) => String(size) === key),
        ids,
      ])
      .filter(([size, ids]) => size && Array.isArray(ids))
      .map(([size, ids]) => [size, ids.filter(isOfSize(size))])
  );

const parseLetters = (lettersByKind, kinds) =>
  Object.fromEntries(
    Object.entries(isObject(lettersByKind) ? lettersByKind : {}).filter(
      ([kind, letters]) => kinds.includes(kind) && /^[A-X]*$/.test(letters)
    )
  );

const { get, save, subscribe, clean } = createSavedState(
  "rubiks-cube-trainer",
  EMPTY,
  ({
    cubeSize,
    chosenCases,
    firstLetters,
    setupKind,
    setupLetters,
    results,
  }) => ({
    cubeSize: TRAINER_SIZES.includes(cubeSize) ? cubeSize : EMPTY.cubeSize,
    chosenCases: parseChosenCases(chosenCases),
    firstLetters: parseLetters(firstLetters, Object.keys(FIRST_LETTERS)),
    setupKind: SETUP_KINDS.includes(setupKind) ? setupKind : EMPTY.setupKind,
    setupLetters: parseLetters(setupLetters, SETUP_KINDS),
    results: Object.fromEntries(
      Object.entries(isObject(results) ? results : {}).filter(([, result]) =>
        isResult(result)
      )
    ),
  })
);

export const getTrainerState = get;

export const subscribeToTrainer = subscribe;

export const chooseCubeSize = (cubeSize) => save({ ...get(), cubeSize });

// The cases to train of the chosen cube.
export const getChosenCases = (doneSteps) => {
  const { cubeSize, chosenCases } = get();
  return chosenCases[cubeSize] ?? getDefaultCases(doneSteps, cubeSize);
};

export const chooseCases = (ids) => {
  const { cubeSize, chosenCases } = get();
  save({ ...get(), chosenCases: { ...chosenCases, [cubeSize]: ids } });
};

// The lessons begin with the pairs that start with these.
export const getFirstLetters = (letterKind) =>
  get().firstLetters[letterKind] ?? FIRST_LETTERS[letterKind];

export const chooseFirstLetters = (letterKind, letters) =>
  save({
    ...get(),
    firstLetters: { ...get().firstLetters, [letterKind]: letters },
  });

export const chooseSetupKind = (setupKind) => save({ ...get(), setupKind });

// Nothing means all of them.
export const getSetupLetters = () => get().setupLetters[get().setupKind] ?? "";

export const chooseSetupLetters = (letters) => {
  const { setupKind, setupLetters } = get();
  save({ ...get(), setupLetters: { ...setupLetters, [setupKind]: letters } });
};

const saveResult = (id, result) =>
  save({ ...get(), results: { ...get().results, [id]: result } });

const getResult = (id) => get().results[id] ?? { level: 0, best: null };

// Without help and without extra moves.
export const saveCleanSolve = (id, time) => {
  const { level, best } = getResult(id);
  const isBest = best === null || time < best;
  saveResult(id, {
    level: Math.min(MAX_LEVEL, level + 1),
    best: isBest ? time : best,
  });
  return { isBest: isBest && best !== null };
};

export const saveNeededHelp = (id) =>
  saveResult(id, { ...getResult(id), level: 0 });

// From a file. The better level and the better time count.
export const addSavedTrainerState = (value) => {
  const saved = clean(value);
  const { chosenCases, firstLetters, setupLetters, results, ...current } =
    get();
  const joined = { ...results };
  for (const [id, { level, best }] of Object.entries(saved.results)) {
    const old = getResult(id);
    const times = [old.best, best].filter((time) => time !== null);
    joined[id] = {
      level: Math.max(old.level, level),
      best: times.length > 0 ? Math.min(...times) : null,
    };
  }
  save({
    ...current,
    chosenCases: { ...saved.chosenCases, ...chosenCases },
    firstLetters: { ...saved.firstLetters, ...firstLetters },
    setupLetters: { ...saved.setupLetters, ...setupLetters },
    results: joined,
  });
};

export const clearTrainerResults = () => save({ ...get(), results: {} });
