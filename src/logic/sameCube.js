// Whether each piece is at the same place and turned in the same way. It works for all
// the puzzles, as accTransform3 brings each piece from its solved place to where it is.
const getNumbers = ({ accTransform3 }) =>
  (accTransform3.toArray?.() ?? accTransform3).flat();

export const isSameCube = (cube, other) =>
  cube.every((piece, index) => {
    const numbers = getNumbers(other[index]);
    return getNumbers(piece).every((number, i) => number === numbers[i]);
  });
