import { describe, expect, it } from "vitest";
import { invertAlgorithm, makeCube } from "../../logic/moves3x3.js";
import { LETTER_SETS } from "../../solvers/blindLetters.js";
import { getMovesOfLetters } from "../../solvers/blindSolver.js";
import { blindUi } from "../../localization/en/enBlind.js";
import { getMessage } from "./letterMessages.js";

// What the learner reads after some letters, on a cube that these letters solve.
const read = (letterKind, solution, letters) => {
  const letterSet = LETTER_SETS[letterKind];
  const moves = getMovesOfLetters([...solution], letterKind);
  const cube = makeCube(invertAlgorithm(moves));
  return getMessage({
    words: blindUi,
    letterSet,
    cube,
    task: "write",
    stage: "write",
    letters: [...letters],
    result: letterSet.checkLetters(letterSet.readLetters(cube), [...letters]),
  });
};

describe("the messages while writing letters", () => {
  it("name the letter of the buffer when a loop ends", () => {
    // K leads back to C, and then O and G are another loop.
    expect(read("tCorners", "HKOGO", "H")).toMatch(/^Right.*\{H\}/);
    expect(read("tCorners", "HKOGO", "HK")).toBe(blindUi.endOfLoop("K", "C"));
    expect(read("corners", "HKOGO", "HK")).toBe(blindUi.endOfLoop("K", "A"));
    expect(read("edges", "HKOGO", "HK")).toBe(blindUi.endOfLoop("K", "B"));
  });

  it("do not say so when the buffer is right from the start", () => {
    expect(read("tCorners", "OGO", "")).toBe(blindUi.newLoop);
  });

  it("do not name a letter at the end of a later loop", () => {
    expect(read("tCorners", "HKOGODBD", "HKOGO")).toBe(blindUi.newLoop);
  });
});
