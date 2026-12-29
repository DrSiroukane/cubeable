import { ui } from "../../localization/words";

// writeMoves: from useWriteMoves.
export const getPlayerStatus = (
  {
    total,
    position,
    direction,
    currentIndex,
    notations,
    hasSolution,
    isSolved,
  },
  // isAlone: the user solves a scramble without the help of the app.
  { isSolving, hasMouse = false, isAlone = false, writeMoves }
) => {
  const { status } = ui;
  if (isSolving) return status.solving;
  if (total === 0 && isAlone && !isSolved) {
    return hasMouse ? status.yourTurnWithMouse : status.yourTurn;
  }
  if (total === 0) {
    return hasMouse ? status.startWithMouse : status.start;
  }
  if (direction < 0) {
    return status.undoing(
      currentIndex + 1,
      total,
      writeMoves(notations[currentIndex])
    );
  }
  if (direction > 0) {
    return status.move(
      currentIndex + 1,
      total,
      writeMoves(notations[currentIndex])
    );
  }
  if (position === total) {
    if (hasSolution) return status.solvedIn(total);
    if (isSolved) return isAlone ? status.solvedAlone : status.solved;
    return status.yourMoves(total);
  }
  return status.nextMove(position + 1, total, writeMoves(notations[position]));
};
