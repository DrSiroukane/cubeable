// Solves a cube the way the lessons for one hand teach it.
import { LAST_PIECES } from "./algorithms.js";
import {
  HOLD_COST,
  NOT_READY_COST,
  PART_SOLVERS,
  TURNS_IN_FRONT,
  TURNS_ON_RIGHT,
  TURNS_ON_TOP,
  countOnTop,
  findPairSolutions,
  findTopMoves,
  getCorner,
  getPairKey,
  getTopKey,
  isSlotSolved,
  middleEdges,
  withoutHold,
} from "./fastSolver.js";
import { HAND_EDGES, HAND_LAST, HAND_TOP } from "./oneHand.js";
import {
  HOLDS,
  TOP_TURNS,
  TOP_TURNS_AND_HOLDS,
  areCentresOn,
  countQuarterTurns,
  findTurns,
  isHome,
  join,
  pickShortest,
  solveInStages,
} from "./solverTools.js";
import {
  FULL_HAND_STAGES,
  HAND_STAGES,
  getStage,
  isReachedInView,
} from "./stages.js";
import { turnStickers } from "./stickerMoves.js";
import { WHOLE_TOP } from "./wholeTop.js";

// The place of a pair is on the right side, in front or at the back, so that R and U are
// enough. For one of the two they always are, as neither can turn an edge over.
// hold: brings that place in front on the right. turns: as they are after it.
const SIDES = {
  front: { faces: "RF", hold: "", turns: [...TURNS_ON_TOP, ...TURNS_ON_RIGHT] },
  back: { faces: "RB", hold: "y", turns: [...TURNS_ON_TOP, ...TURNS_IN_FRONT] },
};

const solutions = {};

const findOption = (view, edge, side) => {
  const { faces, hold: toFront, turns } = SIDES[side];
  const hold = findTurns(view, HOLDS, (held) =>
    areCentresOn(held, edge, faces)
  );
  solutions[side] ??= findPairSolutions(turns);
  const held = turnStickers(view, hold);
  const found = solutions[side].get(
    getPairKey(turnStickers(held, toFront), edge)
  );
  return (
    found && {
      edge,
      side,
      hold,
      // The colour of the pair that is on the right then.
      right: [...edge].find((letter) => held[letter][letter] === "R"),
      steps: found.steps.map((step) =>
        toFront ? withoutHold(step, toFront) : step
      ),
      cost: found.cost + (hold ? HOLD_COST : 0),
    }
  );
};

export const findHandOptions = (view) =>
  middleEdges
    .filter((edge) => !isHome(view, edge) || !isHome(view, getCorner(edge)))
    .flatMap((edge) =>
      Object.keys(SIDES).map((side) => findOption(view, edge, side))
    )
    .filter(Boolean);

const takeOutPart = (view) => {
  const options = TOP_TURNS_AND_HOLDS.filter(
    (turns) => !isSlotSolved(turnStickers(view, turns), "RF")
  ).flatMap((turns) =>
    TURNS_ON_RIGHT.map((takeOut) => {
      const moves = join(turns, takeOut);
      const after = turnStickers(view, moves);
      const next = findHandOptions(after);
      const nextCost =
        next.length > 0
          ? pickShortest(next).cost
          : NOT_READY_COST * (10 - countOnTop(after));
      return { moves, cost: countQuarterTurns(moves) + nextCost };
    })
  );
  return { note: { id: "takeOutPair" }, moves: pickShortest(options).moves };
};

const solvePairPart = (view) => {
  const options = findHandOptions(view);
  if (options.length === 0) return takeOutPart(view);
  const { edge, side, hold, right, steps } = pickShortest(options);
  const piece = getCorner(edge);
  const note = { piece, side, right };
  if (!hold && steps.length === 1) {
    return {
      note: { id: "handInsert", ...note, insert: steps[0] },
      moves: steps[0],
    };
  }
  return {
    note: { id: "handPrepare", ...note, isTurned: hold !== "" },
    moves: join(hold, ...steps.slice(0, -1)),
  };
};

const reaches = (stageId, view, moves) =>
  isReachedInView(getStage(stageId), turnStickers(view, moves));

const solveEdgesPart = (view) => {
  for (const [name, algorithm] of Object.entries(HAND_EDGES)) {
    for (const hold of HOLDS) {
      const moves = join(hold, algorithm);
      if (reaches("handEdges", view, moves)) {
        return { note: { id: "handEdges", name }, moves };
      }
    }
  }
  throw new Error("Unknown last edges");
};

let topMoves;

// The names are those of Level 4, so each case is there once.
const solveTopPart = (view) => {
  topMoves ??= findTopMoves({ ...WHOLE_TOP, ...HAND_TOP });
  const { name, moves } = topMoves.get(getTopKey(view)) ?? {};
  if (!name) return PART_SOLVERS.yellowFace(view);
  const id = name in HAND_TOP ? "handTop" : "wholeTop";
  return { note: { id, name }, moves };
};

const LAST = { ...LAST_PIECES, ...HAND_LAST };

const solveLastPart = (view) => {
  if (reaches("lastCorners", view, "")) return solveEdgesPart(view);
  for (const [name, algorithm] of Object.entries(LAST)) {
    for (const turn of TOP_TURNS) {
      const moved = turnStickers(view, join(turn, algorithm));
      const lastTurn = TOP_TURNS.find((candidate) =>
        reaches("handLast", moved, candidate)
      );
      if (lastTurn === undefined) continue;
      const note = name in HAND_LAST ? { id: "handLast", name } : { id: name };
      return { note, moves: join(turn, algorithm, lastTurn) };
    }
  }
  return PART_SOLVERS.lastCorners(view);
};

const HAND_SOLVERS = {
  ...PART_SOLVERS,
  handPairs: solvePairPart,
  handEdges: solveEdgesPart,
  handTop: solveTopPart,
  handLast: solveLastPart,
};

export const solveOneHanded = (cube, lastStage) =>
  solveInStages(cube, HAND_STAGES, HAND_SOLVERS, lastStage);

// With everything from Level 3 and Level 4.
export const solveOneHandedFully = (cube, lastStage) =>
  solveInStages(cube, FULL_HAND_STAGES, HAND_SOLVERS, lastStage);
