import { LESSONS } from "../../lessons/lessons.js";
import { beforeEach, describe, expect, it } from "vitest";
import {
  explanations,
  trainer as trainerTexts,
} from "../../localization/en/en.js";
import {
  STEPS,
  getCubeSize,
  getLayersOfStage,
  getMovesOfSize,
  isGoalReached,
} from "../../lessons/lessons.js";
import { countStages, getStagesOf } from "../../solvers/stages.js";
import { PYRAMID } from "../../puzzles/pyramid/pyramidMoves.js";
import { MEGAMINX } from "../../puzzles/megaminx/minxMoves.js";
import { SKEWB } from "../../puzzles/skewb/skewbMoves.js";
import { SQUARE1 } from "../../puzzles/square1/square1Moves.js";
import { getBigStickers } from "./bigIcon.js";
import { createStopwatch, formatTime } from "../../cube/stopwatch.js";
import {
  PAIR_CASES,
  SETUP_CASES,
  TRAINER_CASES,
  TRAINER_GROUPS,
  TRAINER_SETS,
  TRAINER_SIZES,
  findPairsToTrain,
  findSetupsToTrain,
  getDefaultCases,
  makeTrainerCube,
  pickCase,
} from "./trainerCases.js";
import {
  addSavedTrainerState,
  chooseCases,
  chooseCubeSize,
  chooseFirstLetters,
  clearTrainerResults,
  getChosenCases,
  getFirstLetters,
  getTrainerState,
  saveCleanSolve,
  saveNeededHelp,
} from "./trainerResults.js";
import { BLIND_WAYS } from "../../solvers/blindSolver.js";
import { getSetupProgress, getSwapSpot } from "./setupProgress.js";

beforeEach(() => window.localStorage.clear());

const IDS = TRAINER_CASES.map(({ id }) => id);

describe("trainer cases", () => {
  it("are the algorithms of the lessons, with their words", () => {
    const countCases = (size) =>
      TRAINER_CASES.filter(({ cubeSize }) => cubeSize === size).length;
    expect(TRAINER_SIZES.map(countCases)).toEqual([
      12, 200, 5, 11, 5, 7, 9, 22,
    ]);
    expect(IDS).toHaveLength(271);
    expect(Object.keys(trainerTexts.cases).sort()).toEqual([...IDS].sort());
    expect(Object.keys(trainerTexts.goals)).toEqual(
      TRAINER_SETS.map(({ stageId }) => stageId)
    );
  });

  it("are all in the list to choose from, in the packs of the lessons", () => {
    const ids = TRAINER_GROUPS.flatMap(({ cases }) => cases).map(
      ({ id }) => id
    );
    expect(ids.sort()).toEqual([...IDS].sort());
    for (const { lessonId, cubeSize, cases } of TRAINER_GROUPS) {
      const lesson = LESSONS.find(({ id }) => id === lessonId);
      expect(getCubeSize(lesson)).toBe(cubeSize);
      expect(cases.every((other) => other.cubeSize === cubeSize)).toBe(true);
      expect(cases.length).toBeLessThanOrEqual(7);
    }
  });

  it.each(TRAINER_CASES.map((trainerCase) => [trainerCase.id, trainerCase]))(
    "%s starts unfinished from every side and is solved by its algorithm",
    (_id, trainerCase) => {
      const { stageId, algorithm, cubeSize } = trainerCase;
      const { makeCube } = getMovesOfSize(cubeSize);
      const stages = getStagesOf([stageId]);
      const setups = new Set();
      const index = stages.findIndex(({ id }) => id === stageId);
      for (let random = 0; random < 1; random += 1 / 32) {
        const { setup, solution, parts } = makeTrainerCube(
          trainerCase,
          () => random
        );
        setups.add(setup);
        const start = makeCube(setup);
        expect(isGoalReached(stageId, start)).toBe(false);
        expect(countStages(start, stages)).toBe(index);
        expect(isGoalReached(stageId, makeCube(`${setup} ${solution}`))).toBe(
          true
        );
        // On a Square-1, holding it right and the first turn are one turn.
        const getMiddle = () => {
          if (cubeSize === SQUARE1) {
            const [first, last] = ["indexOf", "lastIndexOf"].map((find) =>
              algorithm[find]("/")
            );
            return algorithm.slice(first, last);
          }
          // The same for the turns of the top before a pair. A joined pair can go in at
          // once from another place too.
          if (stageId === "pairs") {
            return /^[RF]'? U['2]? \S+$/.test(solution)
              ? algorithm[0]
              : algorithm.replace(/^U['2]? /, "");
          }
          return algorithm;
        };
        expect(solution).toContain(getMiddle());
        for (const { note } of parts) {
          expect(explanations[note.id](note)).toBeTruthy();
        }
      }
      expect(setups.size).toBe(
        cubeSize === SQUARE1
          ? 16
          : ({
              miniEnds: 32,
              pairs: 16,
              hugeSides: 2,
              pyraEdges: 9,
              minxLastCorners: 25,
            }[stageId] ?? (cubeSize === MEGAMINX ? 5 : 4))
      );
    }
  );

  const BIG_CASES = TRAINER_CASES.filter(({ cubeSize }) => cubeSize > 3);

  it.each(BIG_CASES.map((trainerCase) => [trainerCase.id, trainerCase]))(
    "%s has a button for every turn, and its own picture",
    (_id, trainerCase) => {
      const { stageId, algorithm, cubeSize } = trainerCase;
      const layers = getLayersOfStage(stageId);
      for (const move of algorithm.split(" ")) {
        expect(layers).toContain(move[0]);
      }
      const stickers = getBigStickers(trainerCase);
      expect(stickers).toHaveLength(3 * cubeSize ** 2);
      const others = BIG_CASES.filter(
        (other) => other.stageId === stageId && other !== trainerCase
      );
      for (const other of others) {
        expect(getBigStickers(other)).not.toEqual(stickers);
      }
    }
  );

  it("start with what the lessons have shown", () => {
    expect(getDefaultCases([], 3)).toEqual(IDS.slice(0, 3));
    expect(getDefaultCases([], 2)).toHaveLength(7);
    // Only the first pack of a big set.
    expect(getDefaultCases([], MEGAMINX)).toHaveLength(5);
    const doneSteps = [
      "yellowCross/line",
      "yellowFace/sune",
      "miniEnds/noPairs",
    ];
    expect(getDefaultCases(doneSteps, 3)).toEqual([
      "fastYellowCross/line",
      "yellowFace/sune",
    ]);
    expect(getDefaultCases(doneSteps, 2)).toEqual(["miniEnds/noPairs"]);
    // Every case can be reached this way.
    const allSteps = STEPS.map(({ key }) => key);
    expect(
      [3, 2, 4, 5, PYRAMID, SKEWB, SQUARE1, MEGAMINX].flatMap((cubeSize) =>
        getDefaultCases(allSteps, cubeSize)
      )
    ).toEqual(IDS);
  });
});

describe("pickCase", () => {
  const count = (ids, results, previousId) => {
    const counts = Object.fromEntries(ids.map((id) => [id, 0]));
    for (let i = 0; i < 1000; i++) {
      counts[pickCase(ids, results, previousId, () => i / 1000).id]++;
    }
    return counts;
  };

  it("brings hard cases back more often, but not only those", () => {
    const [hard, known] = IDS;
    const counts = count([hard, known], { [known]: { level: 4 } });
    expect(counts[hard]).toBeGreaterThan(8 * counts[known] - 10);
    expect(counts[known]).toBeGreaterThan(50);
  });

  it("does not repeat a case, unless it is the only one", () => {
    expect(count(IDS.slice(0, 3), {}, IDS[0])[IDS[0]]).toBe(0);
    expect(pickCase([IDS[5]], {}, IDS[5]).id).toBe(IDS[5]);
  });
});

describe("setup moves", () => {
  const { makeCube } = getMovesOfSize(3);

  it("have a case for every letter that needs a setup", () => {
    const countOf = (kind) =>
      SETUP_CASES.filter(({ letterKind }) => letterKind === kind).length;
    // 24 letters without those of the buffer and the one at the swap spot.
    expect(["edges", "tCorners", "corners"].map(countOf)).toEqual([21, 20, 20]);
    for (const setupCase of SETUP_CASES) {
      const { setup, solution, parts } = makeTrainerCube(setupCase);
      expect(isGoalReached(setupCase.stageId, makeCube(setup))).toBe(false);
      expect(solution).toBe(setupCase.algorithm);
      expect(parts.map(({ note }) => note.letter)).toEqual([setupCase.letters]);
      // The whole cube is solved, not only this kind of piece.
      const end = makeCube(`${setup} ${solution}`);
      expect(isGoalReached("blindOdd", end)).toBe(true);
    }
  });

  it("begin with the short ones, and only have the chosen letters", () => {
    expect(findSetupsToTrain("tCorners", "", {})).toEqual(
      [..."EOXGK"].map((letter) => `setup/tCorners/${letter}`)
    );
    expect(findSetupsToTrain("edges", "AL", {})).toEqual([
      "setup/edges/L",
      "setup/edges/A",
    ]);
  });

  it("say whether a setup works, once the swap is made", () => {
    const setupCase = SETUP_CASES.find(({ id }) => id === "setup/tCorners/O");
    const { setup } = makeTrainerCube(setupCase);
    const swap = BLIND_WAYS.tCorners.swap.split(" ");
    const read = (before, numSwapMoves = swap.length, after = "") => {
      const notations = [before, ...swap, after].filter(Boolean).join(" ");
      const made = [before, ...swap.slice(0, numSwapMoves), after];
      return getSetupProgress(setupCase, setup, {
        notations: notations.split(" "),
        position: made.filter(Boolean).join(" ").split(" ").length,
      });
    };
    expect(
      getSetupProgress(setupCase, setup, { notations: ["B"], position: 1 })
    ).toEqual({ part: "setup", isWrong: false });
    expect(read("B", 3)).toEqual({ part: "swap", isWrong: false });
    expect(read("B")).toEqual({ part: "back", isWrong: false });
    // A detour that gets there too.
    expect(read("D B2 B'").isWrong).toBe(true);
    expect(read("B2 B'").isWrong).toBe(false);
    expect(read("B'").isWrong).toBe(true);
    expect(read("").isWrong).toBe(true);
    // The first swap was wrong, the same swap took it back, and now it is right.
    expect(read(`B' ${swap.join(" ")} ${swap.join(" ")} B B`).isWrong).toBe(
      false
    );
    expect(["edges", "tCorners", "corners"].map(getSwapSpot)).toEqual([
      "D",
      "B",
      "P",
    ]);
  });
});

describe("pairs of letters", () => {
  const idsOf = (letters, kind = "corners") =>
    PAIR_CASES.filter(
      (pair) => pair.letterKind === kind && letters.includes(pair.letters[0])
    ).map(({ id }) => id);
  const learned = { level: 2, best: 1000 };

  it("are solved by their algorithm, with the cube held in one way", () => {
    expect(PAIR_CASES).toHaveLength(378 + 440);
    for (const pair of PAIR_CASES) {
      const { setup, solution, parts } = makeTrainerCube(pair);
      const { makeCube } = getMovesOfSize(3);
      expect(isGoalReached(pair.stageId, makeCube(setup))).toBe(false);
      const end = makeCube(`${setup} ${solution}`);
      expect(isGoalReached(pair.stageId, end)).toBe(true);
      expect(solution).toBe(pair.algorithm);
      expect(parts).toHaveLength(1);
    }
    expect(pickCase(["corners/CG"], {}).letters).toBe("CG");
  });

  it("come a few at a time, the easy ones first", () => {
    const first = findPairsToTrain("corners", "C", {});
    expect(first).toEqual(idsOf("C").slice(0, 5));
    const [one, two, three] = first;
    // Known a little is still being learned.
    const results = { [one]: { level: 1, best: null } };
    expect(findPairsToTrain("corners", "C", results)).toHaveLength(5);
    results[one] = learned;
    results[two] = learned;
    results[three] = { level: 0, best: null };
    const next = findPairsToTrain("corners", "C", results);
    expect(next).toEqual(idsOf("C").slice(0, 7));
    const all = Object.fromEntries(idsOf("CG").map((id) => [id, learned]));
    expect(findPairsToTrain("corners", "CG", all)).toHaveLength(36);
    const edges = findPairsToTrain("m2", "A", all);
    expect(edges).toEqual(idsOf("A", "m2").slice(0, 5));
    // These begin with another turn than the lesson says.
    const last = idsOf("A", "m2").slice(-4);
    expect(last.sort()).toEqual(["m2/AC", "m2/AI", "m2/AS", "m2/AW"]);
  });

  it("remember the first letters, also those from a file", () => {
    expect(getFirstLetters("corners")).toBe("C");
    addSavedTrainerState({ firstLetters: { corners: "GH" } });
    expect(getFirstLetters("corners")).toBe("GH");
    chooseFirstLetters("corners", "B");
    addSavedTrainerState({ firstLetters: { corners: "GH" } });
    expect(getFirstLetters("corners")).toBe("B");
    expect(getFirstLetters("m2")).toBe("A");
  });
});

describe("results", () => {
  const [id] = IDS;

  it("go up with clean solves and back to the start with help", () => {
    expect(saveCleanSolve(id, 5000)).toEqual({ isBest: false });
    expect(saveCleanSolve(id, 6000)).toEqual({ isBest: false });
    expect(saveCleanSolve(id, 4000)).toEqual({ isBest: true });
    expect(getTrainerState().results[id]).toEqual({ level: 3, best: 4000 });
    for (let i = 0; i < 5; i++) saveCleanSolve(id, 5000);
    expect(getTrainerState().results[id].level).toBe(4);
    saveNeededHelp(id);
    expect(getTrainerState().results[id]).toEqual({ level: 0, best: 4000 });
  });

  it("can be cleared without losing the chosen cases", () => {
    chooseCases([id]);
    saveCleanSolve(id, 5000);
    clearTrainerResults();
    expect(getTrainerState()).toEqual({
      cubeSize: 3,
      chosenCases: { 3: [id] },
      firstLetters: {},
      setupKind: "edges",
      setupLetters: {},
      results: {},
    });
  });

  it("keep the chosen cases of each cube", () => {
    // Saved before there were cases of the 2x2.
    window.localStorage.setItem(
      "rubiks-cube-trainer",
      JSON.stringify({ chosenCases: [id, "nonsense"], results: {} })
    );
    expect(getChosenCases([])).toEqual([id]);
    chooseCubeSize(2);
    expect(getChosenCases([])).toHaveLength(7);
    chooseCases(["miniTop/sune"]);
    expect(getChosenCases([])).toEqual(["miniTop/sune"]);
    chooseCubeSize(PYRAMID);
    expect(getChosenCases([])).toHaveLength(5);
    chooseCases(["pyraEdges/flip"]);
    addSavedTrainerState(JSON.parse(JSON.stringify(getTrainerState())));
    expect(getChosenCases([])).toEqual(["pyraEdges/flip"]);
    chooseCubeSize(3);
    expect(getChosenCases([])).toEqual([id]);
  });

  it.each([
    "nonsense",
    "null",
    '{"chosenCases":3,"results":null}',
    '{"cubeSize":7,"chosenCases":{"2":5,"9":[],"pyramid":["pyraEdges/flip"]}}',
    '{"results":{"yellowFace/sune":{"level":99,"best":"x"}}}',
    '{"firstLetters":{"corners":"12","centres":"A"}}',
    '{"setupKind":"m2","setupLetters":{"edges":"ab","m2":"A"}}',
  ])("ignore damaged data: %s", (text) => {
    window.localStorage.setItem("rubiks-cube-trainer", text);
    expect(getTrainerState()).toEqual({
      cubeSize: 3,
      chosenCases: {},
      firstLetters: {},
      setupKind: "edges",
      setupLetters: {},
      results: {},
    });
  });
});

describe("stopwatch", () => {
  it("does not count while it is paused", () => {
    let time = 100;
    const stopwatch = createStopwatch(() => time);
    time = 600;
    stopwatch.pause();
    stopwatch.pause();
    time = 9000;
    expect(stopwatch.getTime()).toBe(500);
    stopwatch.resume();
    stopwatch.resume();
    time = 9250;
    expect(stopwatch.getTime()).toBe(750);
  });

  it.each([
    [0, "0.0"],
    [4260, "4.2"],
    [59_990, "59.9"],
    [60_000, "1:00.0"],
    [125_300, "2:05.3"],
  ])("shows %i ms as %s", (time, text) => {
    expect(formatTime(time)).toBe(text);
  });
});
