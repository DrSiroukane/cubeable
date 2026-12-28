import { MORE_COLOURS } from "../puzzles/megaminx/minxColours.js";

// The colours of the stickers in the drawn pictures.
export const FIGURE_COLOURS = {
  U: "#ffe500",
  D: "#ffffff",
  F: "#0a8a2a",
  R: "#ff8c00",
  B: "#1450d8",
  L: "#e00000",
  ...MORE_COLOURS,
};

// The body of the puzzle, which is the line around each sticker.
export const FIGURE_BODY = "#1b1f26";

// A sticker that does not matter.
export const FIGURE_HIDDEN = "#5b616b";

// One of the colours of a Megaminx is grey, so there it is nearly as dark as the body.
export const MINX_HIDDEN = "#363c47";

// The same stickers with less ink. The lines stay dark: they need little ink, and without
// them nobody can tell the stickers apart.
export const INK_SAVER_COLOURS = {
  [FIGURE_HIDDEN]: "#a1a9b5",
  [MINX_HIDDEN]: "#505967",
};

// A hidden side that is open like a page is lighter, so that nobody takes it for the cube.
export const PAGE_COLOURS = { line: "#8d97a5", hidden: "#c6cdd6" };
