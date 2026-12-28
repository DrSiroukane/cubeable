// Reads the backup of Twisty Timer, another timer for the phone. It has a line for each
// solve: puzzle, category, time, date, scramble, penalty and comment.
import { OTHER_PUZZLES, getOther } from "../../puzzles/puzzles.js";
import { MEGAMINX } from "../../puzzles/megaminx/minxMoves.js";
import { SQUARE1 } from "../../puzzles/square1/square1Moves.js";
import { readTurns } from "./readTurns.js";
import { PLUS_TWO, DNF } from "./timerStats.js";

// The scramble of a Megaminx has several lines, so one solve can too.
const SOLVE =
  /^\s*"([^"\r\n]*)";"(.*?)";"(\d+)";"(\d+)";"([^"]*)";"(\d+)"(?:;|\s*$)/gm;
const SIZES = {
  ...{ 222: 2, 333: 3, 444: 4, 555: 5 },
  ...Object.fromEntries(
    OTHER_PUZZLES.map((puzzle) => [getOther(puzzle).shortId, puzzle])
  ),
  mega: MEGAMINX,
};
// Others are such as with one hand, which would spoil the averages.
const CATEGORY = "Normal";
const PENALTIES = { 0: null, 1: PLUS_TWO, 2: DNF };

// Their time already has the two seconds in it, and ours has not.
const getTime = (time, penalty) =>
  Math.floor((penalty === PLUS_TWO ? time - 2000 : time) / 10) * 10;

// It writes the turns of a Square-1 in another way, and those of a Megaminx in lines.
const getScramble = (scramble, size) =>
  ([SQUARE1, MEGAMINX].includes(size) && readTurns(scramble, size).turns) ||
  scramble;

// Gives { solves, numOther }: the solves of each puzzle, and how many there are of
// what this timer does not know. Gives null for a file of another kind.
export const readTwistyTimer = (text) => {
  const found = [...text.matchAll(SOLVE)];
  if (found.length === 0) return null;
  const solves = {};
  let numOther = 0;
  for (const [, puzzle, category, time, date, scramble, code] of found) {
    const size = SIZES[puzzle];
    const penalty = PENALTIES[code];
    if (!size || category !== CATEGORY || penalty === undefined) {
      numOther++;
      continue;
    }
    solves[size] ??= [];
    solves[size].push({
      time: Math.max(0, getTime(Number(time), penalty)),
      penalty,
      ...(scramble && { scramble: getScramble(scramble, size) }),
      date: Number(date),
    });
  }
  return { solves, numOther };
};
