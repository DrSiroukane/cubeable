// The cube of each size that somebody was solving when they left its screen, maybe by
// mistake. It is still there when they come back, until the app is closed.
// { scramble, setup, isHelped, hasSolution }: setup are all the moves so far, from a
// solved cube, and hasSolution says whether the app was showing the moves.
const cubes = {};

export const getKeptCube = (cubeSize) => cubes[cubeSize] ?? null;

export const keepCube = (cubeSize, cube) => {
  cubes[cubeSize] = cube;
};
