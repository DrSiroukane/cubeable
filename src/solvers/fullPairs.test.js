import { describe, expect, it } from "vitest";
import { invertAlgorithm, makeCube } from "../logic/moves3x3.js";
import { FULL_PAIR_NAMES, LESSONS } from "../lessons/lessons.js";
import { pairCases, pairLessons } from "../localization/en/enFullPairs.js";
import {
  PAIR_INSERTS,
  STUCK_PAIRS,
  YELLOW_CROSS,
  YELLOW_FACE,
} from "./algorithms.js";
import {
  makePairsSolver,
  solveFullPairs,
  solveSmoothly,
  solveWithFullPairs,
} from "./fastSolver.js";
import {
  ALL_PAIRS,
  BASIC_PAIRS,
  FULL_PAIRS,
  MIRRORED_PAIRS,
  PAIR_PACKS,
  findLastInsert,
  mirrorPair,
} from "./fullPairs.js";
import {
  getStage,
  isReachedInView,
  sortLetters,
  viewStickers,
} from "./stages.js";
import { turnStickers } from "./stickerMoves.js";

const SOLVED = viewStickers(makeCube(""));
const TOP_TURNS = ["", "U", "U2", "U'"];

const makeView = (algorithm) =>
  turnStickers(SOLVED, invertAlgorithm(algorithm));
const arePairsDone = (view) => isReachedInView(getStage("pairs"), view);

const CORNER = sortLetters("DFR");
const EDGE = sortLetters("FR");

const readPieces = (view) => JSON.stringify([view[CORNER], view[EDGE]]);

const capitalise = (text) => text[0].toUpperCase() + text.slice(1);

const FACES = {
  F: "front",
  R: "right",
  B: "back",
  L: "left",
  U: "up",
  D: "below",
};

// The name of a case, only from where its stickers are.
const nameCase = (view) => {
  const [corner, edge] = [view[CORNER], view[EDGE]];
  const isCornerOnTop = Object.values(corner).includes("U");
  const isEdgeOnTop = Object.values(edge).includes("U");
  const place = Object.values(corner).sort().join("");
  expect(place).toBe(isCornerOnTop ? "FRU" : "DFR");
  const white = FACES[corner.D];
  if (!isEdgeOnTop) {
    expect(Object.values(edge).sort().join("")).toBe("FR");
    const kind = isCornerOnTop ? "Edge" : "Both";
    return `${white}${kind}${edge.F === "F" ? "Solved" : "Flipped"}`;
  }
  const colour = edge.F === "U" ? "F" : "R";
  const side = colour === "F" ? edge.R : edge.F;
  if (!isCornerOnTop) {
    // The side of the edge is above its centre.
    expect(side).toBe(colour === "F" ? "R" : "F");
    return `${white}Corner${capitalise(FACES[side])}`;
  }
  const where = `${white}${capitalise(FACES[side])}`;
  if (white === "up") return where + capitalise(FACES[colour]);
  return where + (corner[colour] === "U" ? "Same" : "Other");
};

describe("the cases of one pair", () => {
  it("are all that there are, and none comes twice", () => {
    // The corner has 3 ways in each place, and the edge 2: 24 with both on top, 6 with
    // only one of them there, twice, and 6 with none. One of these is solved.
    expect(Object.keys(ALL_PAIRS)).toHaveLength(24 + 6 + 6 + 6 - 1);
    const looks = Object.values(ALL_PAIRS).flatMap((moves) => {
      const view = makeView(moves);
      return new Set(
        TOP_TURNS.map((turn) => readPieces(turnStickers(view, turn)))
      );
    });
    const seen = looks.flatMap((set) => [...set]);
    expect(new Set(seen).size).toBe(seen.length);
  });

  it.each(Object.entries(FULL_PAIRS))(
    "%s looks like its name",
    (name, moves) => {
      expect(nameCase(makeView(moves))).toBe(name);
    }
  );

  it("have those of Level 2 with the names that they would have here", () => {
    const [joinedFront, joinedRight, apartBack, apartLeft] =
      Object.values(PAIR_INSERTS);
    expect(nameCase(makeView(apartBack))).toBe("rightBackOther");
    expect(nameCase(makeView(apartLeft))).toBe("frontLeftOther");
    expect(nameCase(makeView(`U ${joinedFront}`))).toBe("frontRightSame");
    expect(nameCase(makeView(`U' ${joinedRight}`))).toBe("rightFrontSame");
  });

  it.each(Object.entries(ALL_PAIRS))(
    "%s leaves everything else alone",
    (_, moves) => {
      const view = makeView(moves);
      expect(arePairsDone(view)).toBe(false);
      for (const name of ["DF", "DR", "DB", "DL", "BR", "FL", "BL"].concat([
        "DBR",
        "DFL",
        "DBL",
      ])) {
        const piece = sortLetters(name);
        expect(view[piece]).toEqual(SOLVED[piece]);
      }
    }
  );

  it("have their own names in the lists", () => {
    const titles = Object.keys(ALL_PAIRS).map((name) => pairCases[name].title);
    expect(new Set(titles).size).toBe(41);
  });
});

describe("the help with full F2L", () => {
  it("only has algorithms that were already taught", () => {
    const known = [];
    let numKnown = Object.keys(BASIC_PAIRS).length;
    for (const [id, names] of Object.entries(FULL_PAIR_NAMES)) {
      known.push(...names);
      numKnown += names.length;
      expect(pairLessons[id].steps.mixed.text[0]).toContain(
        `you know ${numKnown} of them`
      );
      const { solve } = LESSONS.find((lesson) => lesson.id === id);
      for (const [name, moves] of Object.entries(FULL_PAIRS)) {
        const setup = `${invertAlgorithm(moves)} U'`;
        const parts = solve(makeCube(setup), "pairs");
        const notes = parts.map(({ note }) => note);
        if (known.includes(name)) {
          expect(notes).toHaveLength(1);
          expect(notes[0]).toMatchObject({ id: "fullPair", name });
        } else {
          expect(notes.map((note) => note.id)).not.toContain("fullPair");
        }
        const solution = parts.map((part) => part.moves).join(" ");
        const end = viewStickers(makeCube(`${setup} ${solution}`));
        expect(arePairsDone(end)).toBe(true);
      }
    }
    expect(numKnown).toBe(41);
  });

  it("makes one turn of the top out of two, and says so", () => {
    const setup = `${invertAlgorithm(FULL_PAIRS.rightLeftOther)}`;
    const [part] = solveFullPairs(makeCube(setup), "pairs");
    expect(part.note.isTurned).toBe(false);
    expect(part.moves).toBe(FULL_PAIRS.rightLeftOther);
    const [turned] = solveFullPairs(makeCube(`${setup} U'`), "pairs");
    expect(turned.note.isTurned).toBe(true);
    expect(turned.moves).toBe("R U R' U R U R'");
  });

  it("finds a case at every place", () => {
    for (const hold of ["y", "y'", "y2"]) {
      const setup = `${invertAlgorithm(FULL_PAIRS.upBackFront)} ${hold}`;
      const parts = solveFullPairs(makeCube(setup), "pairs");
      expect(parts).toHaveLength(1);
      expect(parts[0].note.name).toBe("upBackFront");
    }
  });

  it("solves whole cubes, hardly with fewer moves", () => {
    const faces = "URFLDB";
    // The same numbers each time.
    let seed = 7;
    const pick = (list) => {
      seed = (seed * 48271) % 2147483647;
      return list[seed % list.length];
    };
    const count = (solve, setup) => {
      const moves = solve(makeCube(setup), "pairs")
        .map((part) => part.moves)
        .join(" ");
      const end = viewStickers(makeCube(`${setup} ${moves}`));
      expect(arePairsDone(end)).toBe(true);
      return moves.split(" ").filter((move) => !/[xyz]/.test(move)).length;
    };
    const numCubes = 60;
    let saved = 0;
    for (let i = 0; i < numCubes; i++) {
      const setup = Array.from(
        { length: 22 },
        () => pick(faces) + pick(["", "'", "2"])
      ).join(" ");
      saved += count(solveSmoothly, setup) - count(solveWithFullPairs, setup);
    }
    expect(saved / numCubes).toBeGreaterThan(0);
    expect(saved / numCubes).toBeLessThan(4);
  });

  it("is the way of Level 2 if nothing is known", () => {
    const setup = invertAlgorithm(FULL_PAIRS.rightLeftOther);
    const notes = makePairsSolver([])(makeCube(setup), "pairs").map(
      ({ note }) => note.id
    );
    expect(notes).not.toContain("fullPair");
  });
});

describe("what the texts say", () => {
  const getText = (name) => {
    const [id] = Object.entries(PAIR_PACKS).find(([, pack]) => name in pack);
    return pairLessons[id].steps[name];
  };
  const PACK = (id) => Object.keys(PAIR_PACKS[id]);
  const [, , APART_BACK, APART_LEFT] = Object.values(PAIR_INSERTS);

  it("38 of the cases are pairs of mirror images", () => {
    const names = Object.keys(ALL_PAIRS);
    const looks = Object.fromEntries(
      names.map((name) => [name, readPieces(makeView(ALL_PAIRS[name]))])
    );
    // The same case can need another turn of the top.
    const findMirror = (name) =>
      names.find((other) =>
        TOP_TURNS.some(
          (turn) =>
            readPieces(
              turnStickers(makeView(mirrorPair(ALL_PAIRS[name])), turn)
            ) === looks[other]
        )
      );
    const alone = names.filter((name) => findMirror(name) === name);
    expect(alone).toEqual([
      "upEdgeFlipped",
      "upEdgeSolved",
      "belowBothFlipped",
    ]);
    expect(names.length - alone.length).toBe(38);
    // And they are taught right after each other.
    for (const pack of Object.values(PAIR_PACKS)) {
      const pairs = Object.keys(pack).filter((name) => !alone.includes(name));
      for (let i = 0; i < pairs.length; i += 2) {
        expect(findMirror(pairs[i])).toBe(pairs[i + 1]);
      }
    }
  });

  it("only call a mirror image what is one", () => {
    for (const name of Object.keys(FULL_PAIRS)) {
      const isCalled = getText(name).text[2].startsWith(
        "The mirror image of the last one: the right"
      );
      expect([name, isCalled]).toEqual([name, MIRRORED_PAIRS.includes(name)]);
    }
  });

  it("the pieces with an algorithm of their own do what the notes say", () => {
    // After some moves: is the corner on top, the edge too, and are they joined?
    const look = (name, count) => {
      const moves = FULL_PAIRS[name].split(" ").slice(0, count).join(" ");
      const { [CORNER]: corner, [EDGE]: edge } = turnStickers(
        makeView(FULL_PAIRS[name]),
        moves
      );
      const isOnTop = (piece) => Object.values(piece).includes("U");
      const isJoined = edge.F === corner.F && edge.R === corner.R;
      return [isOnTop(corner), isOnTop(edge), isJoined];
    };
    expect(look("rightBothFlipped", 2)).toEqual([true, true, false]);
    expect(look("rightBothFlipped", 8)).toEqual([true, true, true]);
    expect(look("frontBothFlipped", 1)).toEqual([true, true, false]);
    expect(look("frontBothFlipped", 7)).toEqual([true, true, true]);
    expect(look("belowBothFlipped", 2)).toEqual([true, false, false]);
    expect(look("belowBothFlipped", 5)).toEqual([false, true, false]);
    expect(look("belowBothFlipped", 7)).toEqual([true, true, true]);
    const { [CORNER]: corner, [EDGE]: edge } = turnStickers(
      makeView(FULL_PAIRS.upEdgeSolved),
      "R2"
    );
    expect(Object.values(corner)).toContain("B");
    expect(Object.values(edge)).toContain("B");
  });

  it("the last three moves are what the notes say", () => {
    for (const [name, algorithm] of Object.entries(FULL_PAIRS)) {
      const { notes } = getText(name);
      const kind = findLastInsert(algorithm);
      const [last] = notes.slice(-1);
      const before = algorithm.split(" ").slice(0, -3).join(" ");
      const view = turnStickers(makeView(algorithm), before);
      const insert = algorithm.split(" ").slice(-3).join(" ");
      if (/case from Level 2/.test(last)) {
        expect([name, kind]).toEqual([name, "apart"]);
        expect(["rightBackOther", "frontLeftOther"]).toContain(nameCase(view));
      } else if (/pair is joined/.test(last) && !/BothFlipped/.test(name)) {
        expect([name, kind]).toEqual([name, "joined"]);
        expect(readPieces(view)).toBe(readPieces(makeView(insert)));
      }
    }
  });

  it("the packs are what their exercises say", () => {
    for (const name of PACK("pairsApart")) {
      expect([APART_BACK, APART_LEFT]).toContain(
        FULL_PAIRS[name].split(" ").slice(-3).join(" ")
      );
    }
    const kinds = PACK("pairsAlike").map((name) =>
      findLastInsert(FULL_PAIRS[name])
    );
    expect(kinds).toEqual([...Array(4).fill("joined"), "apart", "apart"]);
    for (const name of PACK("pairsWhiteUp")) {
      const view = turnStickers(
        makeView(FULL_PAIRS[name]),
        FULL_PAIRS[name].split(" ").slice(0, 3).join(" ")
      );
      expect(view[CORNER].D).not.toBe("U");
      expect(findLastInsert(FULL_PAIRS[name])).toBe("apart");
    }
    for (const name of PACK("pairsEdgeIn")) {
      const sides = new Set(FULL_PAIRS[name].match(/[A-Z]/g));
      sides.delete("U");
      expect([...sides].sort().join("")).toBe(
        name.endsWith("Flipped") ? "FR" : "R"
      );
    }
    const getLength = (name) => FULL_PAIRS[name].split(" ").length;
    const longest = Math.min(...PACK("pairsBothIn").map(getLength));
    const others = Object.keys(FULL_PAIRS).filter(
      (name) => !PACK("pairsBothIn").includes(name)
    );
    expect(Math.max(...others.map(getLength))).toBeLessThanOrEqual(longest);
  });

  it("three of them are shorter than in Level 2, or as long as they say", () => {
    const getLength = (moves) => moves.split(" ").length;
    expect(getLength(STUCK_PAIRS.edgeIn)).toBe(11);
    expect(getLength(FULL_PAIRS.upEdgeSolved)).toBe(7);
    expect(getLength(STUCK_PAIRS.bothIn)).toBe(11);
    expect(getLength(FULL_PAIRS.belowBothFlipped)).toBe(9);
    expect(getLength(FULL_PAIRS.upEdgeFlipped)).toBe(6);
    expect(FULL_PAIRS.belowCornerFront).toBe(STUCK_PAIRS.cornerIn);
  });

  it("other algorithms are inside or backwards", () => {
    const { rightBothSolved, frontBothSolved } = FULL_PAIRS;
    const isSame = (one, other) =>
      expect(turnStickers(SOLVED, one)).toEqual(turnStickers(SOLVED, other));
    isSame(rightBothSolved, `R U2 ${YELLOW_FACE.sune} R'`);
    isSame(frontBothSolved, `R ${YELLOW_FACE.antisune} U2 R'`);
    expect(frontBothSolved).toBe(invertAlgorithm(rightBothSolved));
    expect(FULL_PAIRS.rightBothFlipped).toBe(`R U ${YELLOW_CROSS} R'`);
    expect(FULL_PAIRS.frontBothFlipped).toBe(
      invertAlgorithm(FULL_PAIRS.rightBothFlipped)
    );
    // Every turn of the top the other way.
    const turnBack = (moves) =>
      moves.replace(
        /U(['2]?)/g,
        (_, end) => ({ "": "U'", "'": "U", 2: "U2" })[end]
      );
    expect(FULL_PAIRS.frontEdgeSolved).toBe(
      turnBack(FULL_PAIRS.rightEdgeSolved)
    );
  });

  it("turning the whole cube makes the front the right side", () => {
    const { text } = pairLessons.fullPairs.steps.fingers;
    expect(text[1]).toContain("`F' U F` becomes `y' R' U R`");
    for (const moves of ["F' U F y'", "y' R' U R"]) {
      expect(makeCube(moves).length).toBe(makeCube("").length);
    }
    expect(turnStickers(SOLVED, "F' U F y'")).toEqual(
      turnStickers(SOLVED, "y' R' U R")
    );
  });
});
