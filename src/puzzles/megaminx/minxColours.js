// The twelve colours of a Megaminx, those of competitions. A letter of a piece is the side
// where it belongs when white is below and grey on top. The six colours of a cube keep
// their letters from there, so that they also have the same signs and words. The six
// others have names.
const COLOURS = {
  U: "grey",
  D: "D",
  F: "lightGreen",
  R: "pink",
  C: "cream",
  G: "lightBlue",
  L: "R",
  H: "B",
  K: "L",
  B: "F",
  N: "purple",
  J: "U",
};

export const MORE_COLOURS = {
  grey: "#a3a9b1",
  pink: "#ff8ac8",
  cream: "#f6dfa4",
  lightBlue: "#5fcbff",
  lightGreen: "#7be032",
  purple: "#8a2bd0",
};

// The colour for a letter of a piece. Anything else stays, such as "-" for the body.
export const getMinxColour = (letter) => COLOURS[letter] ?? letter;

export const MINX_LETTERS = Object.keys(COLOURS);

const LETTERS = Object.fromEntries(
  Object.entries(COLOURS).map(([letter, colour]) => [colour, letter])
);

export const getLetterOfColour = (colour) => LETTERS[colour];
