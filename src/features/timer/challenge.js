// A friend solves the same mix, and both see who was faster. Everything about it is in
// the link, so nobody needs an account.
import { createSavedState } from "../../storage/savedState.js";
import { SQUARE1 } from "../../puzzles/square1/square1Moves.js";
import { keepMix } from "./currentMix.js";
import { readTurns } from "./readTurns.js";
import { TIMER_SIZES } from "./timerScramble.js";
import { chooseTimerSize } from "./timerSolves.js";
import { getSolveTime } from "./timerStats.js";

const PARAMETER = "challenge";
const MAX_TIME = 600 * 60_000;

const isChallenge = ({ cubeSize, scramble, time, date }) =>
  TIMER_SIZES.includes(cubeSize) &&
  Boolean(readTurns(scramble, cubeSize).turns) &&
  time > 0 &&
  time < MAX_TIME &&
  Number.isFinite(date);

// { cubeSize, scramble, time, date }, with the time of the friend and when the link was
// opened.
const { get, save, subscribe } = createSavedState(
  "rubiks-cube-challenge",
  null,
  (challenge) => (challenge && isChallenge(challenge) ? challenge : null)
);

export const getChallenge = get;
export const subscribeToChallenge = subscribe;
export const closeChallenge = () => save(null);

export const canChallenge = (cubeSize, solve) =>
  Boolean(solve?.scramble) &&
  Number.isFinite(getSolveTime(solve)) &&
  getSolveTime(solve) > 0 &&
  Boolean(readTurns(solve.scramble, cubeSize).turns);

// Without signs that some apps change in a link: 3.2345.R2U-F2, or square1.2345.1x0s-3x3
// for (1,0) / (-3,3).
const writeTurns = (cubeSize, scramble) =>
  cubeSize === SQUARE1
    ? scramble
        .replace(/[\s()]/g, "")
        .replaceAll(",", "x")
        .replaceAll("/", "s")
    : scramble.replace(/\s+/g, "").replaceAll("'", "-");

const readTurnsOfLink = (cubeSize, turns) =>
  cubeSize === SQUARE1
    ? turns.replaceAll("x", ",").replaceAll("s", "/")
    : turns.replaceAll("-", "'");

export const makeLink = (cubeSize, solve, page = window.location.href) => {
  const link = new URL(import.meta.env.BASE_URL, page);
  const turns = writeTurns(cubeSize, solve.scramble);
  const time = Math.round(getSolveTime(solve) / 10);
  link.searchParams.set(PARAMETER, [cubeSize, time, turns].join("."));
  return link.href;
};

export const readLink = (search) => {
  const text = new URLSearchParams(search).get(PARAMETER);
  const [puzzle, time, turns = ""] = (text ?? "").split(".");
  const cubeSize = TIMER_SIZES.find((size) => String(size) === puzzle);
  const challenge = {
    cubeSize,
    scramble: readTurns(readTurnsOfLink(cubeSize, turns), cubeSize).turns,
    time: Number(time) * 10,
    date: Date.now(),
  };
  return challenge.scramble && isChallenge(challenge) ? challenge : null;
};

// For somebody who opens the app with such a link. The way back leads to the main page.
export const acceptChallengeOfLink = () => {
  const { search, pathname } = window.location;
  if (!new URLSearchParams(search).has(PARAMETER)) return;
  window.history.replaceState(null, "", pathname);
  const challenge = readLink(search);
  if (!challenge) return;
  save(challenge);
  chooseTimerSize(challenge.cubeSize);
  keepMix(challenge.cubeSize, challenge.scramble);
  window.history.pushState({ screenId: "timer" }, "");
};

// Says how it was sent: "shared", "copied", "shown", or null if the user changed their
// mind.
export const sendChallenge = async (cubeSize, solve, text) => {
  const url = makeLink(cubeSize, solve);
  // On a computer, a link to paste is what people expect.
  if (navigator.share && window.matchMedia("(pointer: coarse)").matches) {
    try {
      await navigator.share({ text, url });
      return "shared";
    } catch (error) {
      if (error.name === "AbortError") return null;
    }
  }
  try {
    await navigator.clipboard.writeText(`${text} ${url}`);
    return "copied";
  } catch {
    // Without the permission to copy, the user can do it by hand.
    window.prompt(text, url);
    return "shown";
  }
};
