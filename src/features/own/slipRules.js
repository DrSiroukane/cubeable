// What slips.js and useRealCube.js have to know about a puzzle to find out what went
// wrong with a real one.
import { toColours, toStickers } from "../../logic/bigFaces.js";
import { getBigMoves } from "../../logic/bigMoves.js";
import * as moves3x3 from "../../logic/moves3x3.js";
import {
  PYRAMID_COLOURS,
  findPyramidSources,
  getPyramidCentres,
  getPyramidSpots,
  readPyramidStickers,
} from "../../puzzles/pyramid/pyramidFacelets.js";
import * as pyramidMoves from "../../puzzles/pyramid/pyramidMoves.js";
import {
  COLOURS,
  FACES,
  ROTATIONS,
  getCentre,
  getSpots,
  isCentre,
  isFixedCentre,
  readStickers,
} from "./facelets.js";
import { isOwnPyramidSwapped } from "./ownCube.js";

const FIRST_LETTER = 0x100;

// Where each sticker comes from in a move of a 3x3.
const findCubeSources = (notation) => {
  // A solved cube on which every sticker has its own letter.
  let code = FIRST_LETTER;
  const marked = moves3x3.makeCube("").map((piece) => ({
    ...piece,
    faces: Object.fromEntries(
      Object.entries(piece.faces).map(([face, colour]) => [
        face,
        colour === "-" ? colour : String.fromCharCode(code++),
      ])
    ),
  }));
  const before = readStickers(marked);
  const after = readStickers(moves3x3.parseMove(notation).makeMove(marked));
  return after.map((letter) => before.indexOf(letter));
};

// And in a move of a 4x4 or a 5x5.
const findBigSources = (notation, cubeSize) => {
  const marks = Array.from(
    { length: FACES.length * cubeSize * cubeSize },
    (_, index) => String.fromCharCode(FIRST_LETTER + index)
  );
  const { turnColours } = getBigMoves(cubeSize);
  const turned = turnColours(toColours(marks, cubeSize), notation);
  return toStickers(turned, cubeSize).map(
    (letter) => letter.charCodeAt(0) - FIRST_LETTER
  );
};

const addSuffixes = (letters, suffixes) =>
  letters.flatMap((letter) => suffixes.map((suffix) => `${letter}${suffix}`));

// - moves: the puzzle itself.
// - turns: those that somebody can make too often, or instead of another one.
// - suffixes: how the same letter can be turned.
// - rotations: of the whole puzzle, to hold it like the one on the screen.
// - readHold: from the stickers, how it is held. A 4x4 has nothing that says it.
// - holds: how else the user may hold it, as any side of a pyramid can be the front.
// - isKnown: the stickers that nobody has to type in.
// - sides: which ones the user shows, one after the other, until it is clear.
const SUFFIXES = ["", "'", "2"];

const CENTRES_OF_5 = FACES.map((face) => getCentre(5, face));

const makeBigRules = (cubeSize) => ({
  // Not made before somebody needs them.
  get moves() {
    return getBigMoves(cubeSize);
  },
  // One layer, two, only the second one, or all in the middle. Taking too few or too many
  // is easy.
  turns: addSuffixes(
    [
      ...FACES,
      ...FACES.map((face) => face.toLowerCase()),
      ...FACES.map((face) => `2${face}`),
      ...(cubeSize > 4 ? FACES.map((face) => `3${face.toLowerCase()}`) : []),
      ..."MES",
    ],
    SUFFIXES
  ),
  suffixes: SUFFIXES,
  rotations: ROTATIONS,
  holds: [""],
  sides: [..."FRBL"],
  colours: COLOURS,
  isKnown: (spot) => isFixedCentre(spot, cubeSize),
  getSpots: (side) => getSpots(cubeSize, side),
  readStickers: (cube) => readStickers(cube, cubeSize),
  findSources: (notation) => findBigSources(notation, cubeSize),
});

export const SLIP_RULES = {
  3: {
    moves: moves3x3,
    turns: addSuffixes(FACES, SUFFIXES),
    suffixes: SUFFIXES,
    rotations: ROTATIONS,
    holds: [""],
    // Always turning the cube to the left. The top is not needed, as every slip can be
    // seen on the sides.
    sides: [..."FRBL"],
    colours: COLOURS,
    isKnown: isCentre,
    getSpots: (side) => getSpots(3, side),
    readStickers: (cube) => readStickers(cube),
    readHold: (stickers) => stickers.filter((_, i) => isCentre(i)).join(""),
    findSources: findCubeSources,
  },
  4: makeBigRules(4),
  5: {
    ...makeBigRules(5),
    get moves() {
      return getBigMoves(5);
    },
    readHold: (stickers) => CENTRES_OF_5.map((spot) => stickers[spot]).join(""),
  },
  [pyramidMoves.PYRAMID]: {
    moves: pyramidMoves,
    // With the tips, as those often turn alone, or together with their corner.
    turns: addSuffixes([..."ULRBulrb"], ["", "'"]),
    suffixes: ["", "'"],
    rotations: ["", "y", "y'"],
    holds: ["", "y", "y'"],
    sides: [..."FRL"],
    colours: PYRAMID_COLOURS,
    isKnown: () => false,
    getSpots: getPyramidSpots,
    readStickers: (pyramid) =>
      readPyramidStickers(pyramid, isOwnPyramidSwapped()),
    readHold: getPyramidCentres,
    findSources: findPyramidSources,
  },
};
