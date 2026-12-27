// The colours of a Square-1. Its pieces have the letters of the places where they belong when
// it is solved, like those of a cube. But it is held with red in front, as at competitions:
// only the red and the orange side have a narrow part in the middle layer.
const COLOURS = { F: "L", R: "F", B: "R", L: "B" };

// The letter of the colour, the same as on a cube, for a letter of a piece.
export const getColourOfSide = (letter) => COLOURS[letter] ?? letter;
