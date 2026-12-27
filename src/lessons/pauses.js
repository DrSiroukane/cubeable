// Where the moves stop while they are played, so that nobody loses the thread: at the end
// of each stage until the user goes on, and for a moment before each smaller part.
import { findGroupEnds } from "./moveGroups.js";

// The solution of the computer has no parts, so there it is after every few moves.
export const COMPUTER_MOVES = 5;

// groups: the moves of a step in parts, if it has no stages.
export const findPauses = ({ solutionParts, notations, groups }) => {
  const total = notations.length;
  const isInside = (position) => position > 0 && position < total;
  if (solutionParts.length > 0) {
    const ends = findGroupEnds(
      solutionParts.map(({ moves }) => moves),
      notations
    );
    const isLastOfStage = (index) =>
      solutionParts[index].stage !== solutionParts[index + 1]?.stage;
    const stops = ends.filter((_, index) => isLastOfStage(index));
    return {
      stops: [...new Set(stops)].filter(isInside),
      rests: [...new Set(ends)].filter(
        (end) => isInside(end) && !stops.includes(end)
      ),
    };
  }
  const rests = groups
    ? findGroupEnds(groups, notations)
    : notations.map((_, index) => index - (index % COMPUTER_MOVES));
  return { stops: [], rests: [...new Set(rests)].filter(isInside) };
};

// The stage that has just been solved, while nothing turns. Undefined in the middle of
// one, and at the very end.
export const findFinishedStage = ({
  solutionParts,
  notations,
  position,
  direction,
}) => {
  if (direction !== 0 || solutionParts.length === 0) return undefined;
  const { stops } = findPauses({ solutionParts, notations });
  if (!stops.includes(position)) return undefined;
  const groups = solutionParts.map(({ moves }) => moves);
  const index = findGroupEnds(groups, notations).lastIndexOf(position);
  return solutionParts[index].stage;
};
