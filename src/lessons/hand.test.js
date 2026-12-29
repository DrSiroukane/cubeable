// Whether what the lessons for one hand say about the cube is true.
import { describe, expect, it } from "vitest";
import { invertAlgorithm, makeCube } from "../logic/moves3x3.js";
import { LAST_PIECES, REPEATED } from "../solvers/algorithms.js";
import { findHandOptions } from "../solvers/handSolver.js";
import { HAND_EDGES, HAND_LAST, HAND_TOP } from "../solvers/oneHand.js";
import { viewStickers } from "../solvers/stages.js";
import { HAND_LESSONS } from "./handLessons.js";
import { STEPS, isExtra, makeCase } from "./lessons.js";

const look = (moves) => viewStickers(makeCube(moves));
const isSame = (one, other) => expect(look(one)).toEqual(look(other));

// Which letters are at each place: { UF: { U: "Y", F: "G" }, ... }.
const readPlaces = (moves) =>
  Object.fromEntries(
    Object.values(look(moves)).map((stickers) => [
      Object.values(stickers).sort().join(""),
      Object.fromEntries(
        Object.entries(stickers).map(([letter, face]) => [face, letter])
      ),
    ])
  );

const at = (places, name, face) =>
  places[[...name].sort().join("")][face ?? name[0]];

const findStep = (key) => STEPS.find((step) => step.key === key);

describe("the lessons for one hand", () => {
  it("are an extra level", () => {
    expect(HAND_LESSONS.every(isExtra)).toBe(true);
  });

  it("bring the right colour to the right", () => {
    const getFirst = (moves) => findHandOptions(look(moves));
    const { setup } = makeCase(findStep("handPairs/goal"));
    // The edge is in front, with orange on its side.
    expect(at(readPlaces(setup), "UF", "F")).toBe("R");
    expect(getFirst(setup)).toMatchObject([
      { side: "front", right: "R", hold: "" },
    ]);

    const [front, back, flipped] = ["front", "back", "flipped"].map((id) =>
      makeCase(findStep(`handPairs/${id}`))
    );
    expect(getFirst(front.setup)).toMatchObject([
      { side: "front", right: "R", hold: "" },
    ]);
    expect(getFirst(back.setup)).toMatchObject([
      { side: "back", right: "F", hold: "y'" },
    ]);
    // Out first, and then green goes to the right.
    expect(getFirst(flipped.setup)).toEqual([]);
    expect(getFirst(`${flipped.setup} R U' R'`)).toMatchObject([
      { side: "back", right: "F", hold: "y'" },
    ]);
  });

  it("say what is the same", () => {
    isSame("r' R", "M");
    isSame("r R'", "M'");
    isSame("r2 R2", "M2");
    isSame(Array(6).fill(REPEATED).join(" "), "");
    isSame("y' R' U R", "F' U F y'");
    expect(invertAlgorithm(HAND_EDGES.frontToRight)).toBe(
      HAND_EDGES.frontToLeft
    );
    expect(invertAlgorithm(HAND_TOP.lightningLeft)).toBe(HAND_TOP.pBackLeft);
    expect(invertAlgorithm(HAND_LAST.aBack)).toBe(HAND_LAST.aRight);
    // Tilted, F becomes U and B becomes D.
    const tilted = LAST_PIECES.aBack.replace(/[FB]/g, (letter) =>
      letter === "F" ? "U" : "D"
    );
    expect(HAND_LAST.aBack).toBe(`x ${tilted} x'`);
  });

  // The places on top that are yellow, and the yellow stickers on the sides.
  it.each([
    ["pLeft", "UB UBL UBR UL", "FU FUL FUR"],
    ["smallRight", "UB UR", "RUB RUF"],
    ["lightningLeft", "UB UF UBL UFR", "LUF"],
    ["pBackLeft", "UF UFL UFR UL", "LUB RUB"],
    ["wLeft", "UF UL UBL UFR", "FUL"],
    ["edgesNear", "UB UL UBL UBR UFL UFR", ""],
    ["edgesOpposite", "UL UR UBL UBR UFL UFR", ""],
    ["noEdges", "UBL UBR UFL UFR", ""],
    ["dotMiddle", "UBL UBR", "LUF RUF"],
  ])("say how %s looks", (name, onTop, onSides) => {
    const places = readPlaces(invertAlgorithm(HAND_TOP[name]));
    const isYellow = (place) => at(places, place) === "U";
    const all = "UB UL UR UF UBL UBR UFL UFR".split(" ");
    expect(all.filter(isYellow).sort()).toEqual(onTop.split(" ").sort());
    for (const side of onSides.split(" ").filter(Boolean)) {
      expect([side, isYellow(side)]).toEqual([side, true]);
    }
  });

  const readSide = (places, face) => {
    const [left, right] = { F: "LR", R: "FB", B: "RL", L: "BF" }[face];
    return [`${face}U${left}`, `${face}U`, `${face}U${right}`].map((place) =>
      at(places, place)
    );
  };

  it("say how the last pieces look", () => {
    const read = (name) => {
      const places = readPlaces(invertAlgorithm(HAND_LAST[name]));
      return Object.fromEntries(
        [..."FRBL"].map((face) => {
          const [left, middle, right] = readSide(places, face);
          const kinds = [
            left === middle && "pairLeft",
            middle === right && "pairRight",
            left === right && "corners",
          ].filter(Boolean);
          return [face, kinds.length === 3 ? "finished" : kinds.join()];
        })
      );
    };
    expect(read("aBack")).toMatchObject({
      F: "pairLeft",
      L: "pairRight",
      B: "corners",
    });
    expect(read("aRight")).toMatchObject({
      F: "pairLeft",
      L: "pairRight",
      R: "corners",
    });
    expect(read("jLeft")).toMatchObject({ F: "pairLeft", L: "finished" });
    expect(read("rLeft")).toEqual({
      F: "pairLeft",
      L: "corners",
      R: "",
      B: "",
    });
    expect(new Set(Object.values(read("nLeft")))).toEqual(
      new Set(["pairLeft"])
    );
  });
});
