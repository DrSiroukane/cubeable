// What the timer keeps apart: each puzzle, and the 3x3 with one hand. That is the same cube
// with the same scrambles, but its times would spoil the averages of two hands.
import { ALL_PUZZLES } from "../../puzzles/puzzles.js";

export const ONE_HANDED = "onehanded";

const CUBES = { [ONE_HANDED]: 3 };

export const TIMER_CATEGORIES = [...ALL_PUZZLES, ONE_HANDED];

// The puzzle that somebody needs for it.
export const getCubeOf = (category) => CUBES[category] ?? category;
