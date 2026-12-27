import { describe, expect, it } from "vitest";
import { findFinishedStage, findPauses } from "./pauses";

const solutionParts = [
  { stage: "cross", moves: "F R" },
  { stage: "cross", moves: "U2 L" },
  { stage: "corners", moves: "R U R' U'" },
  { stage: "corners", moves: "D" },
];
const notations = solutionParts.flatMap(({ moves }) => moves.split(" "));

describe("the pauses of a solution", () => {
  it("stops after each stage, and rests before each other part", () => {
    expect(findPauses({ solutionParts, notations })).toEqual({
      stops: [4],
      rests: [2, 8],
    });
  });

  it("still fits when a half turn was made in two steps", () => {
    const inSteps = notations.flatMap((one) =>
      one === "U2" ? ["U", "U"] : [one]
    );
    expect(findPauses({ solutionParts, notations: inSteps })).toEqual({
      stops: [5],
      rests: [2, 9],
    });
  });

  it("rests between the parts of a lesson step", () => {
    const groups = ["R U", "R'", "U'"];
    const moves = groups.join(" ").split(" ");
    expect(findPauses({ solutionParts: [], notations: moves, groups })).toEqual(
      { stops: [], rests: [2, 3] }
    );
    expect(
      findPauses({ solutionParts: [], notations: moves, groups: ["R U R' U'"] })
    ).toEqual({ stops: [], rests: [] });
  });

  it("rests after every few moves of the computer", () => {
    const moves = Array.from({ length: 12 }, () => "R");
    expect(findPauses({ solutionParts: [], notations: moves })).toEqual({
      stops: [],
      rests: [5, 10],
    });
  });

  it("knows which stage has just been solved", () => {
    const find = (position, direction = 0) =>
      findFinishedStage({ solutionParts, notations, position, direction });
    expect(find(4)).toBe("cross");
    expect(find(4, 1)).toBeUndefined();
    for (const position of [0, 2, 3, 5, 8, 9]) {
      expect([position, find(position)]).toEqual([position, undefined]);
    }
  });
});
