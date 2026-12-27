// What slips.js and useRealCube.js have to know about a puzzle to find out what went
// wrong with a real one. The others are not here, as they have no fixed centres that say
// how they are held, or too many pieces.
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
  getSpots,
  isCentre,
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

const addSuffixes = (letters, suffixes) =>
  letters.flatMap((letter) => suffixes.map((suffix) => `${letter}${suffix}`));

// - moves: the puzzle itself.
// - turns: those that somebody can make too often, or instead of another one.
// - suffixes: how the same letter can be turned.
// - rotations: of the whole puzzle, to hold it like the one on the screen.
// - readHold: from the stickers, how it is held.
// - holds: how else the user may hold it, as any side of a pyramid can be the front.
// - isKnown: the stickers that nobody has to type in.
// - sides: which ones the user shows, one after the other, until it is clear.
export const SLIP_RULES = {
  3: {
    moves: moves3x3,
    turns: addSuffixes(FACES, ["", "'", "2"]),
    suffixes: ["", "'", "2"],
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
