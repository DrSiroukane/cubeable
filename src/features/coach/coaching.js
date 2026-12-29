// Whether the app is used by a coach or by a learner. A coach has other pages, so that
// nobody has to look past what is meant for the other one.
import { createSavedState } from "../../storage/savedState.js";

const DEFAULT = {
  isCoach: false,
  // Whether the pages for coaches were ever open. Everybody else never needs a way there.
  hasCoached: false,
  session: null,
  step: null,
};

const parseText = (value) => (typeof value === "string" ? value : null);

const {
  get: getCoaching,
  save,
  subscribe: subscribeToCoaching,
} = createSavedState("rubiks-cube-coach", DEFAULT, (saved) => ({
  isCoach: saved.isCoach === true,
  // It was not saved at first, but only a coach has a session.
  hasCoached:
    saved.hasCoached === true ||
    saved.isCoach === true ||
    parseText(saved.session) !== null,
  session: parseText(saved.session),
  step: parseText(saved.step),
}));

export { getCoaching, subscribeToCoaching };

export const startCoaching = () =>
  save({ ...getCoaching(), isCoach: true, hasCoached: true });

export const stopCoaching = () => save({ ...getCoaching(), isCoach: false });

// The session that was open last, to find the next one.
export const saveSession = (session) => save({ ...getCoaching(), session });

// Where the class is in a lesson. The progress of the coach has nothing to do with it.
export const saveClassStep = (step) => save({ ...getCoaching(), step });
