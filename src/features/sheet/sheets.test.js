import { createElement } from "react";
import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { findFigure, hasFigure } from "../../lessons/caseFigure";
import { lessons, sheet } from "../../localization/words";
import { invertAlgorithm, makeCube } from "../../logic/moves3x3";
import { PYRAMID } from "../../puzzles/pyramid/pyramidMoves";
import { getStage } from "../../solvers/stages";
import { MEGAMINX } from "../../puzzles/megaminx/minxMoves";
import { SKEWB } from "../../puzzles/skewb/skewbMoves";
import { SQUARE1 } from "../../puzzles/square1/square1Moves";
import FlatFigure from "../../ui/FlatFigure";
import { TRAINER_CASES } from "../trainer/trainerCases";
import { findColours } from "./caseColours";
import { drawCube } from "../../ui/drawCube";
import { OPEN_SIDES } from "./openSides";
import { makeQrCode } from "./qrCode";
import {
  SHEETS,
  findOtherLetters,
  findSheetTriggers,
  getPuzzleUrl,
  getSheetsOf,
  getShortName,
} from "./sheets";

const LISTS = SHEETS.filter(({ isList }) => isList);
const METHODS = SHEETS.filter(
  ({ isList, letterKind }) => !isList && !letterKind
);
const getCases = ({ pages }) =>
  pages.flatMap(({ groups = [] }) => groups).flatMap(({ cases }) => cases);
const countCases = (id) =>
  getCases(LISTS.find((list) => list.id === id)).length;

describe("the sheets with instructions", () => {
  const pages = SHEETS.flatMap((one) => one.pages).filter(
    (page) => page.stages
  );
  const stages = pages.flatMap((page) => page.stages);

  it("have words for all their pages, stages and cases, and for no others", () => {
    const sortIds = (all) => all.map(({ id }) => id).sort();
    expect(Object.keys(sheet.pages).sort()).toEqual(sortIds(pages));
    // The grey star of a Megaminx is on both sheets.
    expect(Object.keys(sheet.stages).sort()).toEqual([
      ...new Set(sortIds(stages)),
    ]);
    for (const { id, cases } of stages) {
      expect(lessons[id].title).toBeTruthy();
      expect([id, Object.keys(sheet.stages[id].cases)]).toEqual([
        id,
        cases.map((one) => one.id),
      ]);
    }
  });

  it("open a hidden side only for a sticker that matters", () => {
    const opened = stages.flatMap(({ id, size, cases }) =>
      cases
        .filter(({ open }) => open)
        .map((one) => ({ ...one, name: `${id}/${one.id}`, size }))
    );
    expect(opened.map(({ name }) => name).sort()).toEqual(
      Object.keys(OPEN_SIDES).sort()
    );
    for (const { name, setup, shown, isLeft, size, open } of opened) {
      const { pages } = drawCube(setup, shown, { isLeft, size, open });
      const sides = new Set(pages.map(({ face }) => face));
      expect([name, [...sides].sort()]).toEqual([name, [...open].sort()]);
      // As few as possible, or the picture gets harder instead of easier.
      expect([name, pages.length <= 6]).toEqual([name, true]);
      // Beside their pieces, without a way that leads there.
      for (const { stickers } of pages) expect(stickers).toHaveLength(1);
      // Grey would only say that it does not matter.
      expect(pages.every(({ stickers }) => stickers[0].letter)).toBe(true);
    }
  });

  it("explain every letter of their moves", () => {
    for (const { id, puzzle, letters = [], pages: own } of METHODS) {
      // On a pyramid, a small letter only turns the tip.
      const known = {
        [PYRAMID]: [..."ULRBr"],
        [SKEWB]: [..."RLUz"],
        [SQUARE1]: [],
        [MEGAMINX]: [..."UFRLD"],
      }[puzzle] ?? [..."UDFBRL", ...letters];
      const used = own
        .flatMap((page) => page.stages)
        .flatMap(({ moves, cases }) => [moves, ...cases.map((c) => c.moves)])
        .flatMap((moves) => moves?.match(/[a-z]/gi) ?? []);
      expect([id, used.filter((letter) => !known.includes(letter))]).toEqual([
        id,
        [],
      ]);
      for (const letter of letters) {
        expect(sheet.otherLetters[letter]).toBeTruthy();
      }
    }
  });
});

describe("the lists of cases", () => {
  it("have words, and are found by their puzzle", () => {
    expect(Object.keys(sheet.lists)).toEqual(LISTS.map(({ id }) => id));
    expect(getSheetsOf(2).map(({ id }) => id)).toEqual([
      "miniBeginner",
      "mini",
    ]);
    expect(getSheetsOf(3)[0].id).toBe("beginner");
    expect(getSheetsOf(PYRAMID).map(({ id }) => id)).toEqual([
      "pyraBeginner",
      "pyraFast",
    ]);
    expect(getSheetsOf(SKEWB).map(({ id }) => id)).toEqual([
      "skewbBeginner",
      "skewbFast",
    ]);
    expect(getSheetsOf(SQUARE1).map(({ id }) => id)).toEqual([
      "square1Beginner",
      "square1Fast",
    ]);
    expect(getSheetsOf(MEGAMINX).map(({ id }) => id)).toEqual([
      "minxBeginner",
      "minxFast",
    ]);
  });

  it("have every case of the trainer for all puzzles but the big cubes", () => {
    const listed = LISTS.flatMap(getCases).map(({ id }) => id);
    const wanted = TRAINER_CASES.filter(({ cubeSize }) =>
      [2, 3, PYRAMID, SKEWB, SQUARE1, MEGAMINX].includes(cubeSize)
    );
    expect(wanted.filter(({ id }) => !listed.includes(id))).toEqual([]);
  });

  it("have as many cases as they say, and none twice", () => {
    expect(countCases("lastPieces")).toBe(21);
    expect(sheet.lists.lastPieces[0]).toMatch(/\b21\b/);
    expect(countCases("wholeTop")).toBe(57);
    expect(sheet.lists.wholeTop[0]).toMatch(/\b57\b/);
    expect(countCases("fullPairs")).toBe(41);
    expect(sheet.lists.fullPairs[0]).toMatch(/\b41\b/);
    expect(countCases("oneHand")).toBe(18);
    for (const list of LISTS) {
      const moves = getCases(list).map(({ algorithm }) => algorithm);
      expect([list.id, new Set(moves).size]).toEqual([list.id, moves.length]);
    }
  });

  it("explain every letter of their moves", () => {
    for (const list of LISTS) {
      const others = findOtherLetters(list);
      for (const letter of others) {
        expect(sheet.otherLetters[letter]).toBeTruthy();
      }
      const known =
        list.puzzle === SKEWB
          ? Object.values(sheet.skewb.allMoves)
              .concat(
                Object.keys(sheet.skewb.allLetters).map((one) => `\`${one}\``)
              )
              .flatMap((text) => text.match(/(?<=`)[a-z]/gi))
          : ["U", "D", "F", "B", "R", "L", ...others];
      const used = getCases(list).flatMap(
        ({ algorithm }) => algorithm.match(/[a-z]/gi) ?? []
      );
      expect(used.filter((letter) => !known.includes(letter))).toEqual([]);
    }
  });

  it("give the usual short name to what has only a description", () => {
    expect(getShortName("lastEdges/opposite")).toBe("H");
    expect(getShortName("wholeTop/tLeft")).toBeUndefined();
  });
});

describe("the pictures of the cases", () => {
  // The top can be turned in any way before the moves.
  const TURNS = ["", "U", "U2", "U'"];

  const describeFigure = ({ stickers, arrows }) =>
    JSON.stringify([
      stickers
        .map(({ face, column, row, letter }) =>
          [face, column, row, letter].join()
        )
        .sort(),
      arrows.map(({ from, to }) => [from, to]),
    ]);

  const draw = ({ stageId, algorithm }, turn = "") => {
    const cube = makeCube(`${invertAlgorithm(algorithm)} ${turn}`.trim());
    return describeFigure(
      ["topCorners", "winterTop"].includes(stageId)
        ? findColours(cube, stageId)
        : findFigure(cube, stageId)
    );
  };

  it("tell all the cases of a sheet apart", () => {
    for (const list of LISTS) {
      const cases = getCases(list).filter(({ stageId }) => hasFigure(stageId));
      const drawn = cases.map((one) => draw(one));
      expect([list.id, new Set(drawn).size]).toEqual([list.id, drawn.length]);
    }
  });

  it("show no case twice, only turned", () => {
    for (const list of LISTS) {
      const cases = getCases(list).filter(
        ({ stageId }) =>
          hasFigure(stageId) && !["lastCorners", "lastEdges"].includes(stageId)
      );
      const drawn = cases.map((one) => draw(one));
      cases.forEach((one, index) => {
        const turned = TURNS.slice(1).map((turn) => draw(one, turn));
        const others = drawn.filter((_, other) => other !== index);
        expect([one.id, turned.some((it) => others.includes(it))]).toEqual([
          one.id,
          false,
        ]);
      });
    }
  });

  it("show every case of a pair as another cube", () => {
    const cases = getCases(LISTS.find(({ id }) => id === "fullPairs"));
    const drawn = cases.map(({ algorithm }) => {
      const { stickers, pages } = drawCube(
        invertAlgorithm(algorithm),
        getStage("pairs").shown,
        { open: "LB" }
      );
      // One page for an edge at the back or on the left, as nobody can see its side.
      expect(pages.length).toBeLessThanOrEqual(1);
      return JSON.stringify([
        stickers.map(({ key, letter, face }) => [letter, face, key.length]),
        pages.map(({ face }) => face),
      ]);
    });
    expect(new Set(drawn).size).toBe(41);
  });

  it("show the pair in front on the left", () => {
    const { stickers } = findColours(
      makeCube(invertAlgorithm("U R U2 R'")),
      "winterTop"
    );
    const find = (column) =>
      stickers.find(
        (one) => one.face === "F" && one.row === 2 && one.column === column
      )?.letter;
    expect(find(0)).toBeTruthy();
    expect(find(0)).toBe(find(1));
  });
});

describe("the trigger legend and QR codes", () => {
  it("finds the coloured triggers used on a sheet in display order", () => {
    const beginner = SHEETS.find(({ id }) => id === "beginner");
    expect(findSheetTriggers(beginner)).toEqual(["rightHand", "lift"]);
    const pll = SHEETS.find(({ id }) => id === "lastPieces");
    expect(findSheetTriggers(pll)).toEqual(["rightHand", "leftHand", "hammer"]);
    const sq1 = SHEETS.find(({ id }) => id === "square1Beginner");
    expect(findSheetTriggers(sq1)).toEqual([]);
  });

  it("builds a valid QR matrix with finder and timing patterns for puzzle URLs", () => {
    const { size, path, matrix } = makeQrCode(
      "https://drsiroukane.github.io/cubeable/3x3/"
    );
    expect(size).toBe(29);
    expect(path.length).toBeGreaterThan(200);
    // Top-left 7x7 finder corners and centre.
    expect(matrix[0][0]).toBe(1);
    expect(matrix[0][6]).toBe(1);
    expect(matrix[6][0]).toBe(1);
    expect(matrix[3][3]).toBe(1);
    expect(matrix[1][1]).toBe(0);
    // Separator around top-left finder.
    expect(matrix[7][0]).toBe(0);
    expect(matrix[0][7]).toBe(0);
    // Alternating timing pattern along row 6.
    expect(matrix[6][8]).toBe(1);
    expect(matrix[6][9]).toBe(0);
    expect(matrix[6][10]).toBe(1);
  });

  it("localizes sheet puzzle URLs for English, French, and Arabic", () => {
    expect(getPuzzleUrl(3, "en")).toBe(
      "https://drsiroukane.github.io/cubeable/3x3/"
    );
    expect(getPuzzleUrl(3, "fr")).toBe(
      "https://drsiroukane.github.io/cubeable/fr/3x3/"
    );
    expect(getPuzzleUrl(SKEWB, "ar")).toBe(
      "https://drsiroukane.github.io/cubeable/ar/skewb/"
    );
    expect(getPuzzleUrl("blind3", "fr")).toBe(
      "https://drsiroukane.github.io/cubeable/fr/blindfolded/"
    );
  });

  it("marks every corner arrow as a corner on both corner-only and mixed PLLs", () => {
    // Aa (corners only): every arrow must be a corner arrow so blue matches the PLL legend.
    const aa = findFigure(
      makeCube(invertAlgorithm("x R' U R' D2 R U' R' D2 R2 x'")),
      "lastPieces"
    );
    const { container: aaBox } = render(
      createElement(FlatFigure, { figure: aa })
    );
    const aaKinds = [
      ...aaBox.querySelectorAll('[data-layer="line"] path[data-arrow]'),
    ].map((node) => node.getAttribute("data-piece-kind"));
    expect(aaKinds.length).toBeGreaterThan(0);
    expect(aaKinds.every((kind) => kind === "corner")).toBe(true);

    // Ua (edges only): every arrow must be an edge arrow.
    const ua = findFigure(
      makeCube(invertAlgorithm("M2 U M U2 M' U M2")),
      "lastPieces"
    );
    const { container: uaBox } = render(
      createElement(FlatFigure, { figure: ua })
    );
    const uaKinds = [
      ...uaBox.querySelectorAll('[data-layer="line"] path[data-arrow]'),
    ].map((node) => node.getAttribute("data-piece-kind"));
    expect(uaKinds.length).toBeGreaterThan(0);
    expect(uaKinds.every((kind) => kind === "edge")).toBe(true);
  });
});
