// A turn of two layers has two names: r, or Rw. The small letter is short, but easy to
// take for R. The app works with r, and only what the user reads changes.
import { createSavedState } from "../storage/savedState.js";

export const WIDE_LETTERS = { small: "r, u, f", w: "Rw, Uw, Fw" };

const { get, save, subscribe } = createSavedState(
  "rubiks-cube-wide-letters",
  { wide: "small" },
  ({ wide }) => ({ wide: Object.hasOwn(WIDE_LETTERS, wide) ? wide : "small" })
);

export const getWideLetters = () => get().wide;

export const chooseWideLetters = (wide) => save({ wide });

export const subscribeToWideLetters = subscribe;

// Writes one or more moves the way that the user likes to read them. hasTips: on a
// pyramid, a small letter is the tip of a corner. It has no other name.
export const writeMoves = (moves, { hasTips = false } = {}) =>
  getWideLetters() === "w" && !hasTips
    ? moves.replace(
        /(^|[^A-Za-z])([udlrfb])(?![A-Za-z])/g,
        (_, before, letter) => `${before}${letter.toUpperCase()}w`
      )
    : moves;
