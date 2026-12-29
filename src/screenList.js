// Everything that the app can show: the tabs of the main menu, and the screens that open
// from them. The addresses of all of them are in addresses.js.
import { SESSIONS } from "./features/coach/sessions";
import { SHEET_PUZZLES } from "./features/sheet/sheets";
import { PUZZLES, getSizeOfPuzzle } from "./lessons/lessons";
import { ALL_PUZZLES } from "./puzzles/puzzles";

export const SCREENS = [
  ...PUZZLES.map((puzzle) => ({
    id: `learn${puzzle}`,
    puzzle,
    cubeSize: getSizeOfPuzzle(puzzle),
    hasPlayer: true,
    hasLessons: true,
  })),
  // The plan of a session for a coach, and its lessons for a whole room.
  ...SESSIONS.flatMap((session) => [
    { id: `session-${session.id}`, session, isPlan: true },
    ...session.rounds.map((_, startRound) => ({
      id: `present-${session.id}-${startRound}`,
      puzzle: session.puzzle,
      cubeSize: getSizeOfPuzzle(session.puzzle),
      hasPlayer: true,
      isCoach: true,
      session,
      startRound,
    })),
  ]),
  // Any other lesson for a whole room.
  ...PUZZLES.map((puzzle) => ({
    id: `coach${puzzle}`,
    puzzle,
    cubeSize: getSizeOfPuzzle(puzzle),
    hasPlayer: true,
    isCoach: true,
  })),
  { id: "trainer", cubeSize: 3, hasPlayer: true, trainerSource: "chosen" },
  { id: "review", cubeSize: 3, hasPlayer: true, trainerSource: "review" },
  { id: "pairs", cubeSize: 3, hasPlayer: true, trainerSource: "corners" },
  { id: "edgePairs", cubeSize: 3, hasPlayer: true, trainerSource: "m2" },
  { id: "setups", cubeSize: 3, hasPlayer: true, trainerSource: "setups" },
  { id: "timer" },
  { id: "times" },
  // How to solve the mix of one of the times.
  ...ALL_PUZZLES.map((puzzle) => ({
    id: `replay${puzzle}`,
    cubeSize: puzzle,
    hasPlayer: true,
    isReplay: true,
  })),
  ...SHEET_PUZZLES.map((puzzle) => ({
    id: `sheet${puzzle}`,
    puzzle,
    isSheet: true,
  })),
  ...ALL_PUZZLES.map((puzzle) => ({
    id: `cube${puzzle}`,
    puzzle,
    cubeSize: puzzle,
    hasPlayer: true,
  })),
  { id: "own" },
  ...ALL_PUZZLES.map((puzzle) => ({
    id: `own${puzzle}`,
    cubeSize: puzzle,
    hasPlayer: true,
    isOwn: true,
  })),
  { id: "example", isExample: true },
];

export const TABS = ["learn", "practise", "solve", "me"];
// What a learner needs would only be in the way of a coach.
export const COACH_TABS = ["teach", "solve", "me"];
