// Finds the next move for a user who has already made some moves of their own.
//
// A plan is a solution: { start, moves }, with the number of moves that were made
// before it, and its moves in a string.

// Four turns of a cube bring a layer back to where it was. The corners of a pyramid or a
// Skewb only need three, and a Megaminx five. getAround says how many it is for a layer.
const SUFFIXES = { 1: "", 2: "2", 3: "'" };

const splitMove = (notation, getAround) => {
  // Only on a Megaminx, where two turns back are not the same as two forwards.
  if (/2'$/.test(notation) && getAround(notation.slice(0, -2)) === 5) {
    return { layer: notation.slice(0, -2), turns: 3 };
  }
  const suffix = notation.slice(-1);
  if (suffix === "2") return { layer: notation.slice(0, -1), turns: 2 };
  if (suffix === "'") {
    const layer = notation.slice(0, -1);
    return { layer, turns: getAround(layer) - 1 };
  }
  return { layer: notation, turns: 1 };
};

const formatMove = ({ layer, turns }, getAround) => {
  const numBack = getAround(layer) - turns;
  if (numBack === 1) return `${layer}'`;
  return `${layer}${turns === 3 && numBack === 2 ? "2'" : SUFFIXES[turns]}`;
};

// Joins turns of the same layer, as the user makes a half turn in two steps. A turn
// that was undone goes away.
export const joinTurns = (notations, getAround = () => 4) =>
  notations
    .map((notation) => splitMove(notation, getAround))
    .reduce((moves, { layer, turns }) => {
      const last = moves.at(-1);
      if (last?.layer !== layer) return [...moves, { layer, turns }];
      const total = (last.turns + turns) % getAround(layer);
      const others = moves.slice(0, -1);
      return total === 0 ? others : [...others, { layer, turns: total }];
    }, []);

const isSame = (move, other) =>
  move?.layer === other?.layer && move?.turns === other?.turns;

// Compares the plan with what was made. Gives the next move, and how many moves
// are left with it. A Square-1 has its own function for this.
const followPlan = (plan, movesMade, getAround) => {
  const planned = joinTurns(plan.moves.split(" ").filter(Boolean), getAround);
  const made = joinTurns(movesMade.slice(plan.start), getAround);
  let numDone = 0;
  while (numDone < made.length && isSame(made[numDone], planned[numDone])) {
    numDone++;
  }
  const numLeft = planned.length - numDone;
  const numAway = made.length - numDone;
  if (numAway === 0) {
    const move = planned[numDone];
    const notation = move && formatMove(move, getAround);
    return { notation, isBack: false, numLeft };
  }
  const last = made.at(-1);
  const next = planned[numDone];
  const around = getAround(last.layer);
  if (numAway === 1 && last.layer === next?.layer) {
    // The same layer, but not far enough or too far.
    const turns = (next.turns - last.turns + around) % around;
    const notation = formatMove({ layer: last.layer, turns }, getAround);
    return { notation, isBack: false, numLeft };
  }
  const turns = around - last.turns;
  const notation = formatMove({ layer: last.layer, turns }, getAround);
  return { notation, isBack: true, numLeft: numLeft + numAway };
};

// findPlan finds a new solution from here, or gives nothing if it is solved. That
// takes a moment, so it is only asked if the user left the plan or finished it. Then
// the shortest way counts: back to the plan, or on with a new one.
export const findNextMove = (
  plan,
  movesMade,
  findPlan,
  getAround = () => 4,
  follow = followPlan
) => {
  const isValid = movesMade.length >= plan.start;
  const way = isValid ? follow(plan, movesMade, getAround) : {};
  if (way.notation && !way.isBack) return { ...way, plan };

  const newPlan = findPlan();
  const newWay = newPlan ? follow(newPlan, movesMade, getAround) : {};
  if (way.notation && !(newWay.numLeft < way.numLeft)) return { ...way, plan };
  return newWay.notation ? { ...newWay, plan: newPlan } : null;
};
