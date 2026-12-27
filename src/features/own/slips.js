// Finds out what went wrong when a real cube does not look like the one on the screen.
// It tries every way to make one mistake in the last moves, and keeps the ones that
// give the colours that the user sees.
import { GO_BACK, SLIP } from "../../cube/checks.js";
import { SLIP_RULES } from "./slipRules.js";

// Longer ones are not a slip any more. Four moves are often left out, or made once too
// often.
const MAX_BLOCK = 8;

// Where each sticker comes from in a move. Turning letters around like this is much
// faster than turning the pieces, and there are many mistakes to try.
const sources = new Map();

const getSources = (rules, notation) => {
  if (!sources.has(rules)) sources.set(rules, new Map());
  const known = sources.get(rules);
  if (!known.has(notation)) known.set(notation, rules.findSources(notation));
  return known.get(notation);
};

const applyMoves = (rules, stickers, notations) =>
  notations.reduce(
    (current, notation) =>
      getSources(rules, notation).map((index) => current[index]),
    stickers
  );

const split = (algorithm) => algorithm.split(" ").filter(Boolean);

// What somebody can make instead of a move.
const findOthers = ({ turns, suffixes }, notation) => {
  if (turns.includes(notation)) return turns;
  // Only the face instead of two layers, or of the whole cube.
  return [...suffixes.map((suffix) => `${notation[0]}${suffix}`), ...turns];
};

// All ways to make one mistake: { id, moves, needed, made }, where made is the whole list
// of moves that somebody made then.
const listSlips = (rules, moves) => {
  const slips = [{ id: "same", made: moves }];
  const { length } = moves;
  for (let end = length - 1; end >= 0; end--) {
    slips.push({
      id: "stopped",
      moves: moves.slice(end).join(" "),
      made: moves.slice(0, end),
    });
  }
  moves.forEach((needed, index) => {
    const [before, after] = [moves.slice(0, index), moves.slice(index + 1)];
    slips.push({ id: "leftOut", moves: needed, made: [...before, ...after] });
    findOthers(rules, needed)
      .filter((other) => other !== needed)
      .forEach((other) =>
        slips.push({
          id: "instead",
          moves: other,
          needed,
          made: [...before, other, ...after],
        })
      );
  });
  for (let size = 2; size <= MAX_BLOCK; size++) {
    for (let start = 0; start + size <= length; start++) {
      const block = moves.slice(start, start + size);
      const [before, after] = [
        moves.slice(0, start),
        moves.slice(start + size),
      ];
      slips.push(
        { id: "leftOut", moves: block.join(" "), made: [...before, ...after] },
        {
          id: "extra",
          moves: block.join(" "),
          made: [...before, ...block, ...block, ...after],
        }
      );
    }
  }
  for (let index = 0; index <= length; index++) {
    rules.turns.forEach((extra) =>
      slips.push({
        id: "extra",
        moves: extra,
        made: [...moves.slice(0, index), extra, ...moves.slice(index)],
      })
    );
  }
  return slips;
};

// A small slip is more likely than a big one, and a short way back is better.
const getCost = ({ id, moves, back }) =>
  back.length + (/leftOut|extra/.test(id) ? 3 * split(moves).length : 0);

const countSame = (moves, others) => {
  const index = moves.findIndex((move, i) => move !== others[i]);
  return index < 0 ? moves.length : index;
};

const isTurnOfAll = (move) => /^[xyz]/.test(move);

// How a cube is held after some turns of the whole cube, and the turn that leads from
// one way to another. Only a few of them come again and again.
const makeHoldFinder = (rules) => {
  const solved = rules.readStickers(rules.moves.makeCube(""));
  const known = new Map();
  const remember = (key, find) => {
    if (!known.has(key)) known.set(key, find());
    return known.get(key);
  };
  const getHold = (turns) =>
    remember(turns.join(" "), () => applyMoves(rules, solved, turns).join(""));
  return (from, to) =>
    remember(`${from.join(" ")} > ${to.join(" ")}`, () =>
      rules.rotations
        .map(split)
        .find((rotation) => getHold([...from, ...rotation]) === getHold(to))
    );
};

// The user holds the cube like the one on the screen, also after a forgotten y. Nothing
// says for sure how a 4x4 is held. So after a forgotten y, the user may still hold it as
// it was, or like the one on the screen.
const findHolds = (
  rules,
  { stickers, expected, made, moves, findRotation }
) => {
  const asItWas = { stickers, rotation: [] };
  const { readHold } = rules;
  if (readHold) {
    const hold = readHold(expected);
    if (readHold(stickers) === hold) return [asItWas];
    for (const turn of rules.rotations) {
      const rotation = split(turn);
      const held = applyMoves(rules, stickers, rotation);
      if (readHold(held) === hold) return [{ stickers: held, rotation }];
    }
  }
  const rotation = findRotation(
    made.filter(isTurnOfAll),
    moves.filter(isTurnOfAll)
  );
  if (rotation.length === 0) return [asItWas];
  return [
    asItWas,
    { stickers: applyMoves(rules, stickers, rotation), rotation },
  ];
};

// cube: before the moves. notations: the moves that should have been made. Gives all the
// cubes that one mistake can lead to, with the most likely slip for each of them:
// - stickers: what that cube looks like, held like the one on the screen
// - made: the moves that lead to it
// - back: the moves that undo it, until the first numRight moves are left
export const findSlips = (cube, notations, puzzle = 3) => {
  const rules = SLIP_RULES[puzzle];
  const { formatMove, invertAlgorithm, parseMove } = rules.moves;
  const moves = notations.map((notation) => formatMove(parseMove(notation)));
  const start = rules.readStickers(cube);
  const expected = applyMoves(rules, start, moves);
  const findRotation = makeHoldFinder(rules);
  const byCube = new Map();
  listSlips(rules, moves).forEach((slip) => {
    const numRight = countSame(slip.made, moves);
    findHolds(rules, {
      stickers: applyMoves(rules, start, slip.made),
      expected,
      made: slip.made,
      moves,
      findRotation,
    }).forEach(({ stickers, rotation }) => {
      const made = [...slip.made, ...rotation];
      const back = split(invertAlgorithm(made.slice(numRight).join(" ")));
      const key = stickers.join("");
      const found = { ...slip, stickers, made, back, numRight };
      const known = byCube.get(key);
      if (known && getCost(known) <= getCost(found)) return;
      byCube.set(key, found);
    });
  });
  return [...byCube.values()];
};

// typed: the stickers that the user has seen, and null for the others.
export const matchSlips = (slips, typed, puzzle = 3) => {
  const rules = SLIP_RULES[puzzle];
  const ways = rules.holds.map((hold) => applyMoves(rules, typed, split(hold)));
  return slips.filter(({ stickers }) =>
    ways.some((way) =>
      way.every((colour, index) => !colour || colour === stickers[index])
    )
  );
};

// Whether the other stickers of this side would tell nothing more about these slips.
export const isEnough = (matches, typed, spots, puzzle = 3) => {
  if (matches.length <= 1) return true;
  if (SLIP_RULES[puzzle].holds.length > 1) return false;
  const [first] = matches;
  return spots.every(
    (spot) =>
      typed[spot] ||
      matches.every(({ stickers }) => stickers[spot] === first.stickers[spot])
  );
};

// Puts the slip and the way back into the parts of a solution. start: the position
// where the moves with the slip began.
export const addWayBack = ({ solutionParts, notations, start, slip }) => {
  const resumeAt = start + slip.numRight;
  let position = 0;
  const [before, after] = [[], []];
  solutionParts.forEach((part) => {
    const all = [];
    let numQuarters = countQuarters(split(part.moves));
    while (numQuarters > 0) {
      const notation = notations[position + all.length];
      all.push(notation);
      numQuarters -= countQuarters([notation]);
    }
    const end = position + all.length;
    const cut = (from, to) =>
      all.slice(Math.max(0, from - position), Math.max(0, to - position));
    const [early, late] = [cut(0, start), cut(resumeAt, end)];
    if (early.length > 0) before.push({ ...part, moves: early.join(" ") });
    if (late.length > 0) after.push({ ...part, moves: late.join(" ") });
    position = end;
  });
  const { stage } = after[0] ?? before.at(-1) ?? solutionParts.at(-1);
  return [
    ...before,
    { stage, note: { id: SLIP }, moves: slip.made.join(" ") },
    { stage, note: { id: GO_BACK }, moves: slip.back.join(" ") },
    ...after,
  ];
};

function countQuarters(moves) {
  return moves.reduce((sum, move) => sum + (move.endsWith("2") ? 2 : 1), 0);
}
