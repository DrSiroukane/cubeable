import { beforeEach, describe, expect, it } from "vitest";
import {
  isMiniSolved,
  isSolvedHoweverHeld,
  makeCube,
} from "../../logic/moves3x3.js";
import { solveLikeBeginner } from "../../solvers/beginnerSolver.js";
import { solveFast } from "../../solvers/fastSolver.js";
import { solveMini } from "../../solvers/miniSolver.js";
import { solveBig } from "../../solvers/bigSolver.js";
import { solveHuge } from "../../solvers/hugeSolver.js";
import { solveHugeYau } from "../../solvers/hugeYauSolver.js";
import { solveYau } from "../../solvers/yauSolver.js";
import { getBigMoves } from "../../logic/bigMoves.js";
import { findChecks } from "../../cube/checks.js";
import { viewStickers } from "../../solvers/stages.js";
import {
  COLOURS,
  ROTATIONS,
  findProblem,
  getNeighbours,
  getSpots,
  makeEmpty,
  readStickers,
  readStickersHeldNormally,
} from "./facelets.js";
import { getCorners } from "./cornerSides.js";
import {
  chooseOwnSize,
  clearStickers,
  findSetup,
  getOwnCube,
  isOwnPyramidSwapped,
  saveCube,
  saveSetup,
  setSticker,
  setStickers,
} from "./ownCube.js";
import {
  getPyramidSpots,
  makeEmptyPyramid,
  readPyramidStickers,
} from "../../puzzles/pyramid/pyramidFacelets.js";
import {
  PYRAMID,
  isSolvedHoweverHeld as isPyramidSolved,
  makeCube as makePyramid,
  makeScramble as makePyramidScramble,
} from "../../puzzles/pyramid/pyramidMoves.js";
import { readMinxStickers } from "../../puzzles/megaminx/minxFacelets.js";
import {
  MEGAMINX,
  makeCube as makeMinx,
} from "../../puzzles/megaminx/minxMoves.js";
import { solvePyramidView } from "../../puzzles/pyramid/pyramidSolver.js";
import { readSkewbStickers } from "../../puzzles/skewb/skewbFacelets.js";
import {
  SKEWB,
  makeCube as makeSkewb,
} from "../../puzzles/skewb/skewbMoves.js";
import { readSquare1Entries } from "../../puzzles/square1/square1Entry.js";
import {
  SQUARE1,
  makeCube as makeSquare1,
  readState,
} from "../../puzzles/square1/square1Moves.js";
import { putTogether, swapSides } from "./arrange.js";
import { straighten, turnFace } from "./straighten.js";
import { SLIP_RULES } from "./slipRules.js";
import { addWayBack, findSlips, isEnough, matchSlips } from "./slips.js";

const pickRandom = (list) => list[Math.floor(Math.random() * list.length)];

const makeScramble = () =>
  Array.from(
    { length: 25 },
    () => pickRandom([..."UDLRFB"]) + pickRandom(["", "2", "'"])
  ).join(" ");

// What somebody sees who looks at each side of this cube.
const readCube = (algorithm, cubeSize = 3) =>
  readStickers(makeCube(algorithm), cubeSize);

const big = getBigMoves(4);

const makeBigScramble = () =>
  Array.from(
    { length: 40 },
    () => pickRandom([..."UDLRFBudlrfb"]) + pickRandom(["", "2", "'"])
  ).join(" ");

const readBigCube = (algorithm) => readStickers(big.makeCube(algorithm), 4);

const huge = getBigMoves(5);

const readHugeCube = (algorithm) =>
  readStickersHeldNormally(huge.makeCube(algorithm), 5);

const swap = (stickers, ...pairs) =>
  pairs.reduce((current, [a, b]) => {
    const next = [...current];
    [next[a], next[b]] = [current[b], current[a]];
    return next;
  }, stickers);

describe("the colours of a real cube", () => {
  it("fit for every cube that turns can reach", () => {
    for (let i = 0; i < 200; i++) {
      const scramble = makeScramble();
      expect(findProblem(readCube(scramble), 3)).toBeNull();
      const held = `${pickRandom(["", "x", "x'", "z", "x2 y"])} ${scramble}`;
      expect(findProblem(readCube(held, 2), 2)).toBeNull();
    }
  });

  it("must all be there", () => {
    expect(findProblem(makeEmpty(3), 3)).toMatchObject({
      id: "empty",
      count: 48,
    });
    expect(findProblem(makeEmpty(2), 2)).toMatchObject({
      id: "empty",
      count: 24,
    });
  });

  it("must be there as often as each other", () => {
    const stickers = readCube("");
    // A yellow one on the front.
    stickers[18] = "U";
    expect(findProblem(stickers, 3)).toMatchObject({
      id: "tooMany",
      colour: "U",
      count: 10,
      needed: 9,
    });
  });

  it("must be on pieces that exist", () => {
    // White and yellow are never on the same edge.
    const { id, spots } = findProblem(swap(readCube(""), [28, 10]), 3);
    expect(id).toBe("noSuchPiece");
    // The other one is an edge that exists.
    expect(spots).toEqual([5, 10]);
  });

  it("fit for every 4x4 that turns can reach, however it is held", () => {
    for (let i = 0; i < 60; i++) {
      const held = `${pickRandom(ROTATIONS)} ${makeBigScramble()}`;
      expect(findProblem(readBigCube(held), 4)).toBeNull();
    }
  });

  it("are looked at on a 4x4 too", () => {
    expect(findProblem(makeEmpty(4), 4)).toMatchObject({
      id: "empty",
      count: 96,
    });
    const solved = readBigCube("");
    const [top, front] = [..."UF"].map((face) => getSpots(4, face));
    // Next to each other at the front edge, and both pieces turned round.
    const [a, b, c, d] = [top[13], front[1], top[14], front[2]];
    expect(findProblem(swap(solved, [a, b], [c, d]), 4)).toBeNull();
    // One piece alone would look like the one beside it.
    const twice = findProblem(swap(solved, [a, b]), 4);
    expect(twice.id).toBe("twice");
    expect(twice.spots).toEqual(expect.arrayContaining([a, b, c, d]));
    // Yellow and white.
    const bottom = getSpots(4, "D");
    const wrong = findProblem(swap(solved, [b, bottom[5]]), 4);
    expect(wrong).toEqual({ id: "noSuchPiece", spots: expect.anything() });
    expect([...wrong.spots].sort()).toEqual([a, b].sort());
    // A corner that somebody has twisted by hand.
    const corner = [top[15], getSpots(4, "R")[0], front[3]];
    const twisted = swap(
      solved,
      [corner[0], corner[1]],
      [corner[1], corner[2]]
    );
    expect(findProblem(twisted, 4).id).toBe("twistedCorner");
  });

  it("fit for every 5x5 that turns can reach", () => {
    for (let i = 0; i < 40; i++) {
      const held = `${makeBigScramble()} ${pickRandom(ROTATIONS)}`;
      const stickers = readHugeCube(held);
      expect(findProblem(stickers, 5)).toBeNull();
      // The middles of the sides say how to hold it.
      expect([..."URFDLB"].map((_, face) => stickers[25 * face + 12])).toEqual([
        ..."URFDLB",
      ]);
    }
  });

  it("are looked at on a 5x5 too", () => {
    expect(findProblem(makeEmpty(5), 5)).toMatchObject({
      id: "empty",
      count: 144,
    });
    const solved = readHugeCube("");
    const [top, front, right] = [..."UFR"].map((face) => getSpots(5, face));
    // The middle of an edge alone, like on a 3x3.
    const middle = [top[22], front[2]];
    expect(findProblem(swap(solved, middle), 5).id).toBe("flippedEdge");
    const other = [top[14], right[2]];
    const swapped = swap(solved, [middle[0], other[0]], [middle[1], other[1]]);
    expect(findProblem(swapped, 5).id).toBe("swappedPieces");
    // Both outer parts of an edge can be the wrong way round, but not one alone.
    const [a, b, c, d] = [top[21], front[1], top[23], front[3]];
    expect(findProblem(swap(solved, [a, b], [c, d]), 5)).toBeNull();
    expect(findProblem(swap(solved, [a, b]), 5).id).toBe("twice");
    const corner = [top[24], right[0], front[4]];
    const twisted = swap(
      solved,
      [corner[0], corner[1]],
      [corner[1], corner[2]]
    );
    expect(findProblem(twisted, 5).id).toBe("twistedCorner");
  });

  it("notices a piece that is there twice", () => {
    // The edges in front get orange, and the ones on the right green.
    const stickers = readCube("");
    [stickers[19], stickers[32]] = ["R", "D"];
    stickers[16] = "F";
    const problem = findProblem(stickers, 3);
    expect(problem.id).toBe("twice");
    expect(problem.spots.length % 2).toBe(0);
  });

  it("notices a cube that was put together wrongly", () => {
    for (let i = 0; i < 50; i++) {
      const stickers = readCube(makeScramble());
      const [a, b, c] = [8, 9, 20];
      const twisted = [...stickers];
      [twisted[a], twisted[b], twisted[c]] = [
        stickers[b],
        stickers[c],
        stickers[a],
      ];
      expect(findProblem(twisted, 3).id).toBe("twistedCorner");
      expect(findProblem(swap(stickers, [7, 19]), 3).id).toBe("flippedEdge");
      // Two edges change places, each as a whole.
      expect(findProblem(swap(stickers, [7, 5], [19, 10]), 3).id).toBe(
        "swappedPieces"
      );
      const mini = readCube(makeScramble(), 2);
      expect(findProblem(swap(mini, [8, 6], [9, 18], [20, 38]), 2)).toBeNull();
      const twistedMini = [...mini];
      [twistedMini[a], twistedMini[b], twistedMini[c]] = [
        mini[b],
        mini[c],
        mini[a],
      ];
      expect(findProblem(twistedMini, 2).id).toBe("twistedCorner");
    }
  });
});

describe("the solution of a real cube", () => {
  it("is for exactly this 3x3", async () => {
    for (let i = 0; i < 8; i++) {
      const stickers = readCube(makeScramble());
      const setup = await findSetup(stickers, 3);
      expect(readCube(setup)).toEqual(stickers);
      const parts = solveLikeBeginner(makeCube(setup));
      const moves = parts.map((part) => part.moves).join(" ");
      expect(isSolvedHoweverHeld(makeCube(`${setup} ${moves}`))).toBe(true);
    }
  }, 30_000);

  it("is for exactly this 2x2, however it is held", async () => {
    for (const hold of ["", "x", "x' y", "z", "x2 y'", "z' y2"]) {
      const stickers = readCube(`${hold} ${makeScramble()}`, 2);
      const setup = await findSetup(stickers, 2);
      expect(readCube(setup, 2)).toEqual(stickers);
      const parts = solveMini(makeCube(setup));
      const moves = parts.map((part) => part.moves).join(" ");
      expect(isMiniSolved(makeCube(`${setup} ${moves}`))).toBe(true);
    }
  }, 30_000);

  it("is for exactly this 4x4, however it is held", async () => {
    for (const hold of ["", "x", "x' y", "z", "x2 y'", "z' y2"]) {
      const stickers = readBigCube(`${hold} ${makeBigScramble()}`);
      const setup = await findSetup(stickers, 4);
      expect(readBigCube(setup)).toEqual(stickers);
      const parts = solveBig(big.makeCube(setup));
      const moves = parts.map((part) => part.moves).join(" ");
      expect(big.isSolvedHoweverHeld(big.makeCube(`${setup} ${moves}`))).toBe(
        true
      );
    }
  }, 30_000);

  it("is for exactly this 5x5", async () => {
    for (let i = 0; i < 4; i++) {
      const stickers = readHugeCube(makeBigScramble());
      const setup = await findSetup(stickers, 5);
      expect(readStickers(huge.makeCube(setup), 5)).toEqual(stickers);
      const parts = solveHugeYau(huge.makeCube(setup));
      const moves = parts.map((part) => part.moves).join(" ");
      const end = huge.makeCube(`${setup} ${moves}`);
      expect(huge.isSolvedHoweverHeld(end)).toBe(true);
    }
    expect(await findSetup(readHugeCube(""), 5)).toBe("");
  }, 60_000);

  it("starts from any moment of it, however it is held", () => {
    const stickers = readStickersHeldNormally(makeCube("R U y F x' D"));
    expect([stickers[4], stickers[22]]).toEqual(["U", "F"]);
    expect(findProblem(stickers, 3)).toBeNull();
  });

  it("needs no moves for a solved one", async () => {
    expect(await findSetup(readCube(""), 3)).toBe("");
    expect(await findSetup(readCube("y", 2), 2)).toBe("y");
    expect(await findSetup(readBigCube("x' y"), 4)).toBe("x' y");
  });
});

const split = (algorithm) => algorithm.split(" ").filter(Boolean);

describe("a slip on the way", () => {
  // The moves between two checks of a real solution.
  const makeSection = (solve = solveLikeBeginner) => {
    const scramble = makeScramble();
    const solutionParts = solve(makeCube(scramble));
    const notations = solutionParts.flatMap(({ moves }) => split(moves));
    const checks = findChecks({ solutionParts, notations });
    const index = Math.floor(Math.random() * checks.length);
    const start = checks[index - 1] ?? 0;
    const before = [scramble, ...notations.slice(0, start)].join(" ");
    const moves = notations.slice(start, checks[index]);
    return { solutionParts, notations, start, before, moves };
  };

  it("is asked about between the parts, and at the end", () => {
    for (let i = 0; i < 10; i++) {
      const solutionParts = solveLikeBeginner(makeCube(makeScramble()));
      const notations = solutionParts.flatMap(({ moves }) => split(moves));
      const checks = findChecks({ solutionParts, notations });
      expect(checks.at(-1)).toBe(notations.length);
      expect(checks.length).toBeGreaterThan(8);
      expect(checks.length).toBeLessThan(28);
      expect(checks).toEqual([...new Set(checks)].sort((a, b) => a - b));
    }
    const notations = split("R U F2 D L B U2");
    expect(findChecks({ solutionParts: [], notations })).toEqual([5, 7]);
  });

  it("is found from the colours of the sides", () => {
    const numSides = [0, 0, 0, 0];
    let numUnsure = 0;
    for (let i = 0; i < 40; i++) {
      const { before, moves } = makeSection();
      const index = Math.floor(Math.random() * moves.length);
      const others = [..."UDLRFB"].flatMap((face) => [face, `${face}'`]);
      const made = [...moves];
      // Another move, or none.
      made.splice(index, 1, ...(i % 2 ? [pickRandom(others)] : []));
      const slips = findSlips(makeCube(before), moves);

      // The user turns the whole cube until the centres are like on the screen.
      const wanted = readCube([before, ...moves].join(" "));
      const centres = [4, 22];
      const turn = ROTATIONS.find((rotation) => {
        const stickers = readCube([before, ...made, rotation].join(" "));
        return centres.every((spot) => stickers[spot] === wanted[spot]);
      });
      const real = readCube([before, ...made, turn].join(" "));

      const typed = makeEmpty(2);
      const sides = [..."FRBL"];
      let matches = slips;
      let count = 0;
      while (matches.length > 1 && count < sides.length) {
        getSpots(3, sides[count++]).forEach((spot) => {
          typed[spot] = real[spot];
        });
        matches = matchSlips(slips, typed);
      }
      numSides[count - 1] += 1;
      // About one in 15,000 looks like another one from all the sides, and only the top or
      // the bottom is different. The app then shows one of them, and asks.
      if (matches.length > 1) numUnsure++;
      const slip = matches.find(
        ({ stickers }) => stickers.join() === real.join()
      );
      expect(slip).toBeDefined();
      // The way back really leads back.
      const fixed = [before, ...slip.made, ...slip.back].join(" ");
      expect(readCube(fixed)).toEqual(
        readCube([before, ...moves.slice(0, slip.numRight)].join(" "))
      );
    }
    // One side is often enough, and two nearly always.
    expect(numSides[0]).toBeGreaterThan(10);
    expect(numSides[0] + numSides[1]).toBeGreaterThan(34);
    expect(numUnsure).toBeLessThan(2);
  }, 60_000);

  it("is told in the way that it happened", () => {
    const find = (moves, made) =>
      findSlips(makeCube("R2 U F"), split(moves)).find(
        ({ stickers }) => stickers.join() === readCube(`R2 U F ${made}`).join()
      );
    const moves = "R U R' F";
    expect(find(moves, moves)).toMatchObject({ id: "same", back: [] });
    expect(find(moves, "R U")).toMatchObject({
      id: "stopped",
      moves: "R' F",
      back: [],
      numRight: 2,
    });
    expect(find(moves, "R U R F")).toMatchObject({
      id: "instead",
      moves: "R",
      needed: "R'",
      back: ["F'", "R'"],
    });
    expect(find(moves, "R R' F")).toMatchObject({ id: "leftOut", moves: "U" });
    expect(find(moves, "R U R' F D")).toMatchObject({
      id: "extra",
      moves: "D",
      back: ["D'"],
      numRight: 4,
    });
    // Once too often.
    expect(find("U R U R' U'", "U R U R' U' R U R' U'")).toMatchObject({
      id: "extra",
      moves: "R U R' U'",
    });
  });

  it("puts the way back into the solution", () => {
    for (let i = 0; i < 20; i++) {
      const section = makeSection(i % 2 ? solveFast : undefined);
      const { solutionParts, notations, start, before, moves } = section;
      const slips = findSlips(makeCube(before), moves).filter(
        ({ back }) => back.length > 0
      );
      const slip = pickRandom(slips);
      const parts = addWayBack({ solutionParts, notations, start, slip });
      expect(parts.every((part) => part.moves && part.stage)).toBe(true);
      const all = parts.map((part) => part.moves).join(" ");
      const scramble = before.split(" ").slice(0, 25).join(" ");
      expect(isSolvedHoweverHeld(makeCube(`${scramble} ${all}`))).toBe(true);
      const position = start + slip.made.length;
      const checks = findChecks({
        solutionParts: parts,
        notations: split(all),
      });
      expect(checks).toContain(position);
      expect(checks).toContain(position + slip.back.length);
    }
  });
});

describe("a slip on the way with a 4x4 and a 5x5", () => {
  const read = (moves, cubeSize) =>
    readStickers(getBigMoves(cubeSize).makeCube(moves), cubeSize);

  // The user shows one side after the other, but only as much as the app needs.
  const findSlip = ({ cubeSize, before, moves, real }) => {
    const { isKnown } = SLIP_RULES[cubeSize];
    const slips = findSlips(
      getBigMoves(cubeSize).makeCube(before),
      moves,
      cubeSize
    );
    const typed = real.map((colour, spot) => (isKnown(spot) ? colour : null));
    let matches = matchSlips(slips, typed, cubeSize);
    let numTyped = 0;
    for (const side of "FRBL") {
      const spots = getSpots(cubeSize, side);
      for (const spot of spots) {
        if (isEnough(matches, typed, spots, cubeSize)) break;
        if (typed[spot]) continue;
        typed[spot] = real[spot];
        numTyped++;
        matches = matchSlips(slips, typed, cubeSize);
      }
    }
    return { matches, numTyped };
  };

  it.each([
    [4, solveBig, 24],
    [4, solveYau, 24],
    [5, solveHuge, 8],
    [5, solveHugeYau, 8],
  ])(
    "is found on a cube of size %i",
    (cubeSize, solve, count) => {
      const { makeCube: makeBig, isSolvedHoweverHeld: isSolved } =
        getBigMoves(cubeSize);
      const { turns, readHold, rotations } = SLIP_RULES[cubeSize];
      const scramble = Array.from(
        { length: 40 },
        () => pickRandom([..."UDLRFBudlrfb"]) + pickRandom(["", "'", "2"])
      ).join(" ");
      const solutionParts = solve(makeBig(scramble));
      const notations = solutionParts.flatMap(({ moves }) => split(moves));
      const checks = findChecks({ solutionParts, notations });
      let numUnsure = 0;
      const all = [];
      for (let i = 0; i < count; i++) {
        const index = Math.floor(Math.random() * checks.length);
        const start = checks[index - 1] ?? 0;
        const moves = notations.slice(start, checks[index]);
        const before = [scramble, ...notations.slice(0, start)].join(" ");
        const made = [...moves];
        made.splice(
          Math.floor(Math.random() * moves.length),
          i % 3 === 1 ? 0 : 1,
          ...(i % 3 ? [pickRandom(turns)] : [])
        );
        // The middles of a 5x5 say how to hold it.
        const wanted = read([before, ...moves].join(" "), cubeSize);
        const real = (readHold ? rotations : [""])
          .map((turn) => read([before, ...made, turn].join(" "), cubeSize))
          .find((one) => !readHold || readHold(one) === readHold(wanted));
        const found = findSlip({ cubeSize, before, moves, real });
        all.push(found.numTyped);
        // A few can only be seen on the top or the bottom. The app then asks.
        if (found.matches.length > 1) numUnsure++;
        const slip = found.matches.find(
          ({ stickers }) => stickers.join() === real.join()
        );
        expect(slip).toBeDefined();
        const parts = addWayBack({ solutionParts, notations, start, slip });
        if (slip.back.length === 0) continue;
        const allMoves = parts.map((part) => part.moves).join(" ");
        expect(isSolved(makeBig(`${scramble} ${allMoves}`))).toBe(true);
      }
      expect(numUnsure).toBeLessThan(count / 4);
      // Far fewer than all the stickers of the four sides.
      const average = all.reduce((sum, one) => sum + one, 0) / all.length;
      expect(average).toBeLessThan(cubeSize * cubeSize * 1.5);
    },
    60_000
  );

  it("is told in the way that it happened", () => {
    const find = (moves, made, cubeSize, turn = "") => {
      const before = "R u F2 l D b'";
      const real = read(`${before} ${made} ${turn}`, cubeSize);
      const { matches } = findSlip({
        cubeSize,
        before,
        moves: split(moves),
        real,
      });
      return matches[0];
    };
    for (const cubeSize of [4, 5]) {
      const moves = "r U R' F r'";
      expect(find(moves, moves, cubeSize)).toMatchObject({ id: "same" });
      // Too few layers, or too many.
      expect(find(moves, "R U R' F r'", cubeSize)).toMatchObject({
        id: "instead",
        moves: "R",
        needed: "r",
      });
      expect(find(moves, "r U r' F r'", cubeSize)).toMatchObject({
        id: "instead",
        moves: "r'",
        needed: "R'",
      });
      expect(find(moves, "r U", cubeSize)).toMatchObject({
        id: "stopped",
        moves: "R' F r'",
      });
    }
    // After a forgotten y, the user may have seen that it must be held differently.
    for (const turn of ["", "y"]) {
      expect(find("U r y F r'", "U r F r'", 4, turn)).toMatchObject({
        id: "leftOut",
        moves: "y",
      });
    }
  });
});

describe("a slip on the way with a pyramid", () => {
  beforeEach(() => window.localStorage.clear());

  const HOLDS = ["", "y", "y'"];
  const TURNS = [..."ULRBulrb"].flatMap((letter) => [letter, `${letter}'`]);

  const read = (moves, isSwapped) =>
    readPyramidStickers(makePyramid(moves), isSwapped);

  const makeSection = () => {
    const scramble = makePyramidScramble()
      .map(({ id }) => id)
      .join(" ");
    const solutionParts = solvePyramidView(viewStickers(makePyramid(scramble)));
    const notations = solutionParts.flatMap(({ moves }) => split(moves));
    const checks = findChecks({ solutionParts, notations });
    const index = Math.floor(Math.random() * checks.length);
    const start = checks[index - 1] ?? 0;
    const before = [scramble, ...notations.slice(0, start)].join(" ");
    const moves = notations.slice(start, checks[index]);
    return { scramble, solutionParts, notations, start, before, moves };
  };

  // The user shows one side after the other, with any side in front.
  const findSlip = ({ before, moves, made, isSwapped }) => {
    const slips = findSlips(makePyramid(before), moves, PYRAMID);
    const real = read(
      [before, ...made, pickRandom(HOLDS)].join(" "),
      isSwapped
    );
    const typed = makeEmptyPyramid();
    let matches = slips;
    for (const side of "FRL") {
      if (matches.length === 1) break;
      getPyramidSpots(side).forEach((spot) => {
        typed[spot] = real[spot];
      });
      matches = matchSlips(slips, typed, PYRAMID);
    }
    expect(matches).toHaveLength(1);
    const [slip] = matches;
    // It looks like the real one, however that is held.
    expect(
      HOLDS.map((hold) =>
        read([before, ...slip.made, hold].join(" "), isSwapped).join()
      )
    ).toContain(real.join());
    return slip;
  };

  it("is found, and its way back leads to the solution", () => {
    for (let i = 0; i < 60; i++) {
      const section = makeSection();
      const { solutionParts, notations, start, before, moves } = section;
      const made = [...moves];
      // Another move, one too many, or none.
      made.splice(
        Math.floor(Math.random() * moves.length),
        i % 3 === 1 ? 0 : 1,
        ...(i % 3 ? [pickRandom(TURNS)] : [])
      );
      const slip = findSlip({ before, moves, made });
      if (slip.back.length === 0) continue;
      const parts = addWayBack({ solutionParts, notations, start, slip });
      const all = parts.map((part) => part.moves).join(" ");
      expect(isPyramidSolved(makePyramid(`${section.scramble} ${all}`))).toBe(
        true
      );
    }
  }, 60_000);

  it("is told in the way that it happened", () => {
    const find = (made, moves = split("U R' L B'")) =>
      findSlip({ before: "R U' B L", moves, made: split(made) });
    expect(find("U R' L B'")).toMatchObject({ id: "same", back: [] });
    expect(find("U R'")).toMatchObject({ id: "stopped", moves: "L B'" });
    expect(find("U R' L' B'")).toMatchObject({
      id: "instead",
      moves: "L'",
      needed: "L",
    });
    // Only the tip, and not the whole corner.
    expect(find("U R' l B'")).toMatchObject({
      id: "instead",
      moves: "l",
      needed: "L",
    });
    // A tip that turned by itself on the way needs only one turn back.
    expect(find("U u R' L B'")).toMatchObject({
      id: "extra",
      moves: "u",
      back: ["u'"],
    });
    expect(find("U L B'", split("U y L B'"))).toMatchObject({
      id: "leftOut",
      moves: "y",
    });
  });

  it("is found when red and blue are the other way round", () => {
    const moves = split("U R' L B'");
    const setup = "R U' B L u r'";
    chooseOwnSize(PYRAMID);
    setStickers(read(setup, true));
    expect(isOwnPyramidSwapped()).toBe(true);
    expect(
      findSlip({
        before: setup,
        moves,
        made: split("U R L B'"),
        isSwapped: true,
      })
    ).toMatchObject({ id: "instead", moves: "R", needed: "R'" });
  });
});

describe("what the browser remembers of it", () => {
  beforeEach(() => window.localStorage.clear());

  it("keeps the colours of all sizes", () => {
    setSticker(0, "L");
    chooseOwnSize(2);
    setSticker(0, "F");
    expect(getOwnCube().stickers[3][0]).toBe("L");
    expect(getOwnCube().stickers[2][0]).toBe("F");
    chooseOwnSize(4);
    setSticker(95, "B");
    saveSetup("r U2 3l");
    window.localStorage.setItem(
      "rubiks-cube-own",
      JSON.stringify(getOwnCube())
    );
    expect(getOwnCube().stickers[4][95]).toBe("B");
    expect(getOwnCube().setups[4]).toBe("r U2 3l");
    chooseOwnSize(2);
    clearStickers();
    expect(getOwnCube().stickers[2]).toEqual(makeEmpty(2));
    expect(getOwnCube().stickers[3][0]).toBe("L");
  });

  it("keeps a pyramid beside the cubes, and how far it is", async () => {
    const start = makePyramid("y L R' U B' u");
    window.localStorage.setItem(
      "rubiks-cube-own",
      JSON.stringify({
        cubeSize: PYRAMID,
        // Orange and white are on no pyramid.
        stickers: { [PYRAMID]: ["R", "D", ...readPyramidStickers(start)] },
      })
    );
    expect(getOwnCube().cubeSize).toBe(PYRAMID);
    expect(getOwnCube().stickers[PYRAMID]).toHaveLength(36);
    expect(getOwnCube().stickers[PYRAMID].slice(0, 2)).toEqual([null, null]);
    expect(getOwnCube().stickers[3]).toEqual(makeEmpty(3));

    // Red and blue stay the other way round when the solution goes on.
    setStickers(readPyramidStickers(start, true));
    expect(isOwnPyramidSwapped()).toBe(true);
    const setup = await findSetup(getOwnCube().stickers[PYRAMID], PYRAMID);
    const next = makePyramid(`${setup} R`);
    saveCube(next, `${setup} R`);
    expect(getOwnCube().stickers[PYRAMID]).toEqual(
      readPyramidStickers(next, true)
    );
    expect(getOwnCube().setups[PYRAMID]).toBe(`${setup} R`);
    clearStickers();
    expect(getOwnCube().stickers[PYRAMID]).toEqual(Array(36).fill(null));
    chooseOwnSize(3);
  });

  it("keeps a Square-1 too, piece by piece", async () => {
    chooseOwnSize(SQUARE1);
    const own = makeSquare1("(1,0) / (3,0) / (-1,3) / (0,3)");
    setStickers(readSquare1Entries(own));
    const setup = await findSetup(getOwnCube().stickers[SQUARE1], SQUARE1);
    expect(readState(makeSquare1(setup))).toEqual(readState(own));
    saveCube(makeSquare1(`${setup} (0,-3) /`), setup);
    expect(getOwnCube().setups[SQUARE1]).toBe(setup);
    expect(getOwnCube().stickers[SQUARE1]).toEqual(
      readSquare1Entries(makeSquare1("(1,0) / (3,0) / (-1,3)"))
    );
    clearStickers();
    expect(getOwnCube().stickers[SQUARE1]).toEqual(Array(17).fill(null));
  });

  it("keeps a Skewb too, and how far it is", async () => {
    chooseOwnSize(SKEWB);
    setStickers(readSkewbStickers(makeSkewb("x R L' U")));
    const setup = await findSetup(getOwnCube().stickers[SKEWB], SKEWB);
    const next = makeSkewb(`${setup} U' L`);
    saveCube(next, `${setup} U' L`);
    expect(getOwnCube().stickers[SKEWB]).toEqual(
      readSkewbStickers(makeSkewb("x R"))
    );
    clearStickers();
    expect(getOwnCube().stickers[SKEWB]).toEqual(Array(30).fill(null));
  });

  it("keeps a Megaminx too, and how far it is", async () => {
    chooseOwnSize(MEGAMINX);
    setStickers(readMinxStickers(makeMinx("R DR' U2")));
    const setup = await findSetup(getOwnCube().stickers[MEGAMINX], MEGAMINX);
    // On the way, the whole Megaminx is held in another way.
    const next = `${setup} U2' y DR`;
    saveCube(makeMinx(next), next);
    expect(getOwnCube().stickers[MEGAMINX]).toEqual(
      readMinxStickers(makeMinx("R DR' y DR"))
    );
    clearStickers();
    const empty = getOwnCube().stickers[MEGAMINX];
    expect(empty).toHaveLength(132);
    expect(empty.filter(Boolean)).toHaveLength(12);
  });

  it("ignores what cannot be", () => {
    window.localStorage.setItem(
      "rubiks-cube-own",
      JSON.stringify({
        cubeSize: 7,
        stickers: { 3: ["pink", "U", null, "U", "L"] },
        setups: { 3: "nonsense", 4: "R nonsense", 5: "7r" },
      })
    );
    const { cubeSize, stickers, setups } = getOwnCube();
    expect(cubeSize).toBe(3);
    // The centre stays what it is.
    expect(stickers[3].slice(0, 5)).toEqual([null, "U", null, "U", "U"]);
    expect(setups).toEqual({
      ...{ 2: "", 3: "", 4: "", 5: "" },
      ...{ pyraminx: "", skewb: "", square1: "", megaminx: "" },
    });
    expect(stickers[4]).toEqual(makeEmpty(4));
    expect(COLOURS).toHaveLength(6);
  });
});

describe("sides that were held in another way", () => {
  const join = (sides) => [..."URFDLB"].flatMap((face) => [...sides[face]]);

  it("are turned until all the pieces exist", () => {
    // A real cube, as somebody showed it to the camera. Only the top was held right.
    const seen = join({
      U: "BBRRURRDD",
      R: "LLLRRURRU",
      F: "ULBFFFFFF",
      D: "FLLFDDUUB",
      L: "UULLLBRUD",
      B: "DDFBBDBBD",
    });
    expect(findProblem(seen, 3).id).toBe("noSuchPiece");
    const { stickers, sides } = straighten(seen, 3);
    expect(findProblem(stickers, 3)).toBeNull();
    expect(sides).toEqual([..."RFDLB"]);
    expect(straighten(stickers, 3)).toBeNull();

    // Photos of the same cube from two corners, each side row after row.
    const corners = getCorners(3).map((shown) =>
      shown.map(({ spots }) => spots.map((spot) => stickers[spot]).join(""))
    );
    expect(corners).toEqual([
      ["BBRRURRDD", "BFFLFFUFF", "LUULRRLRR"],
      ["UFFUDLBDL", "RLUULUDBL", "BBDBBDDDF"],
    ]);
  });

  it("are found although a colour is wrong", () => {
    const mix = "R U2 F' L D B2 R' U F2 L'";
    const right = readStickers(makeCube(mix));
    right[2] = right[2] === "D" ? "L" : "D";
    const seen = turnFace(turnFace(right, "B"), "L");
    expect(straighten(seen, 3)).toEqual({ stickers: right, sides: ["L", "B"] });
  });

  it("are found on a 4x4, although two colours are wrong", () => {
    const mix = "x r U2 F' l D b2 R' u F2 L' f D2 R u' B2 l2 U F r' D";
    const right = readBigCube(mix);
    const other = right.findIndex((colour) => colour !== right[2]);
    const known = swap(right, [2, other]);
    const seen = turnFace(turnFace(turnFace(known, "B"), "L"), "L");
    expect(straighten(seen, 4)).toEqual({ stickers: known, sides: ["L", "B"] });
  });

  it("are found on a 5x5, although two colours are wrong", () => {
    const right = readHugeCube(
      "r U2 F' l D b2 R' u F2 L' f D2 R u' B2 l2 U F r' D"
    );
    const other = right.findIndex((colour) => colour !== right[1]);
    const known = swap(right, [1, other]);
    const seen = turnFace(turnFace(turnFace(known, "B"), "L"), "L");
    const straight = { stickers: known, sides: ["L", "B"] };
    expect(straighten(seen, 5)).toEqual(straight);
    // Its sides cannot be in another order.
    expect(putTogether(seen, 5)).toEqual(straight);
  });

  it("are put in order if they were shown in another one", () => {
    const right = readBigCube(
      "x r U2 F' l D b2 R' u F2 L' f D2 R u' B2 l2 U F r' D"
    );
    const mixedUp = swapSides(swapSides(right, "R", "U", 4), "L", "R", 4);
    const seen = turnFace(turnFace(mixedUp, "B"), "L");
    const moved = { stickers: right, sides: [], isMoved: true };
    expect(putTogether(seen, 4)).toEqual(moved);

    // Also with two wrong colours, which stay where they are.
    const other = right.findIndex((colour) => colour !== right[2]);
    const known = swap(right, [2, other]);
    expect(putTogether(swapSides(known, "D", "B", 4), 4)).toEqual({
      ...moved,
      stickers: known,
    });

    // Nothing to move.
    expect(putTogether(right, 4)).toBeNull();
    expect(putTogether(turnFace(right, "U"), 4)).toEqual({
      stickers: right,
      sides: ["U"],
    });
    expect(putTogether(makeEmpty(4), 4)).toBeNull();
  });

  it("change places, and look the same as before in the pictures", () => {
    const right = readBigCube(
      "r U2 F' l D b2 R' u F2 L' f D2 R u' B2 l2 U F r'"
    );
    const look = (stickers, face) =>
      getCorners(4)
        .flat()
        .find((side) => side.face === face)
        .spots.map((spot) => stickers[spot]);
    const swapped = swapSides(right, "F", "L", 4);
    expect(look(swapped, "F")).toEqual(look(right, "L"));
    expect(look(swapped, "L")).toEqual(look(right, "F"));
    for (const face of "URDB") {
      expect(look(swapped, face)).toEqual(look(right, face));
    }
    // If that makes the cube right, sides that were held in another way are turned too.
    expect(swapSides(turnFace(swapped, "F"), "L", "F", 4)).toEqual(right);
  });

  it("are left alone while something is missing", () => {
    expect(straighten(makeEmpty(3), 3)).toBeNull();
    expect(straighten(makeEmpty(2), 2)).toBeNull();
  });

  it("turn clockwise, like the moves", () => {
    // A turn of the front also takes the sides around it along.
    const front = (stickers) => getSpots(3, "F").map((spot) => stickers[spot]);
    expect(front(turnFace(readStickers(makeCube("R U")), "F"))).toEqual(
      front(readStickers(makeCube("R U F")))
    );
  });

  it("have the same centres around them as the cube of the app", () => {
    expect(getNeighbours("F")).toEqual({
      top: "U",
      before: "L",
      next: "R",
      bottom: "D",
    });
    expect(getNeighbours("U")).toMatchObject({ top: "B", next: "R" });
    expect(getNeighbours("D")).toMatchObject({ top: "F", next: "R" });
    expect(getNeighbours("B")).toMatchObject({ top: "U", next: "L" });
  });
});
