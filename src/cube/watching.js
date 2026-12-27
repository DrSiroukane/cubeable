// How the user likes to watch the moves that the app makes.
import { createSavedState } from "../lessons/savedState.js";

export const SPEEDS = [
  { id: "slow", value: 1200 },
  { id: "normal", value: 400 },
  { id: "fast", value: 150 },
];

// What the light bulb shows.
export const LIGHTS = ["all", "pieces", "arrows", "off"];

// Slow enough to follow the pieces.
// hasPauses: the moves stop after each stage, and rest before each smaller part.
// hasDimColours: what does not matter yet is dim instead of grey, also in the lessons.
const DEFAULT = {
  speed: "slow",
  light: "all",
  hasPauses: true,
  hasDimColours: false,
};

const isSpeed = (speed) => SPEEDS.some(({ id }) => id === speed);

// Before there was a choice of four, it was saved in two parts.
const parseLight = ({ light, hasFocus, hasArrows }) => {
  if (LIGHTS.includes(light)) return light;
  if (hasFocus === false) return "off";
  return hasArrows === false ? "pieces" : "all";
};

const { get, save, subscribe } = createSavedState(
  "rubiks-cube-watching",
  DEFAULT,
  (saved) => ({
    speed: isSpeed(saved.speed) ? saved.speed : DEFAULT.speed,
    light: parseLight(saved),
    hasPauses: saved.hasPauses !== false,
    hasDimColours: saved.hasDimColours === true,
  })
);

export const getWatchingSpeed = () =>
  SPEEDS.find(({ id }) => id === get().speed).value;

export const saveWatchingSpeed = (value) =>
  save({ ...get(), speed: SPEEDS.find((speed) => speed.value === value).id });

export const getWatching = get;

export const chooseLight = (light) => save({ ...get(), light });

export const choosePauses = (hasPauses) => save({ ...get(), hasPauses });

export const chooseDimColours = (hasDimColours) =>
  save({ ...get(), hasDimColours });

export const subscribeToWatching = subscribe;
