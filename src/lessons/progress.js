// Remembers in the browser which steps are done and where the learner stopped.
import { createSavedState } from "../storage/savedState.js";

// aloneSteps: whole cubes that were solved without any help.
const EMPTY = { lastStep: null, doneSteps: [], aloneSteps: [] };

// Something else, such as after an extension of the browser has changed it, would stop
// the page from showing.
const keepKeys = (list) =>
  Array.isArray(list) ? list.filter((key) => typeof key === "string") : [];

const { get, save, subscribe, clean } = createSavedState(
  "rubiks-cube-lessons",
  EMPTY,
  ({ lastStep, doneSteps, aloneSteps }) => ({
    lastStep: typeof lastStep === "string" ? lastStep : null,
    doneSteps: keepKeys(doneSteps),
    aloneSteps: keepKeys(aloneSteps),
  })
);

export const getProgress = get;

export const subscribeToProgress = subscribe;

export const saveLastStep = (key) => {
  const current = getProgress();
  if (current.lastStep !== key) save({ ...current, lastStep: key });
};

const addTo = (list, key) => {
  const current = getProgress();
  if (current[list].includes(key)) return;
  save({ ...current, [list]: [...current[list], key] });
};

export const markStepDone = (key) => addTo("doneSteps", key);

export const markSolvedAlone = (key) => addTo("aloneSteps", key);

// From a file. What is done in one of them is done.
export const addSavedProgress = (value) => {
  const saved = clean(value);
  const current = getProgress();
  const join = (list) => [...new Set([...current[list], ...saved[list]])];
  // Somebody who has already done more here goes on here.
  const goesOnHere = current.doneSteps.length > saved.doneSteps.length;
  const [first, second] = goesOnHere ? [current, saved] : [saved, current];
  save({
    lastStep: first.lastStep ?? second.lastStep,
    doneSteps: join("doneSteps"),
    aloneSteps: join("aloneSteps"),
  });
};

// Also where the learner stopped, so that the app greets them like a new one.
export const clearProgress = () => save(EMPTY);
