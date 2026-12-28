import { useState } from "react";
import CubeMessage from "../ui/CubeMessage";
import { StyledMove, StyledTurnButtons } from "../ui/MovePlayer.styles";
import { useThreeAppActions } from "../context";
import { ui } from "../localization/words";
import { getOther, getWordsOf } from "../puzzles/puzzles";
import { SQUARE1, getKeyOfMove } from "../puzzles/square1/square1Moves";
import { widenTurn } from "./turnModes";
import { useWriteMoves } from "../localization/useWriteMoves";

const BASIC_LAYERS = "UDLRFBxyz";
const FAST_LAYERS = "UDLRFByMrf";
const BIG_LAYERS = "UDLRFBrxyz";
// All that the computer uses on a big cube.
const COMPUTER_LAYERS = { 4: "UDLRFBruf", 5: "UDLRFBudlrfb" };
// How the keys of a Square-1 are written, like in its moves: the upper and the lower layer,
// with a plus for clockwise.
const SQUARE1_KEYS = {
  U: "(+,0)",
  "U'": "(−,0)",
  D: "(0,+)",
  "D'": "(0,−)",
  "/": "/",
};
// More than these do not fit beside each other on a phone.
const MAX_IN_ROW = 10;
// More than these need narrower keys there, to have only three rows.
const MAX_IN_THREE_ROWS = 12;

const getLayers = (cubeSize, hasFastLayers, isComputer) => {
  const other = getOther(cubeSize);
  if (other?.keys) return other.keys;
  if (cubeSize > 3) return isComputer ? COMPUTER_LAYERS[cubeSize] : BIG_LAYERS;
  return cubeSize === 3 && hasFastLayers ? FAST_LAYERS : BASIC_LAYERS;
};

const getNames = (cubeSize) =>
  getWordsOf(ui.otherLayers, cubeSize) ?? ui.layers;

const describeTurn = (notation, cubeSize) => {
  if (notation === "/") return getNames(SQUARE1)[notation];
  const describe = notation.endsWith("'") ? ui.counterClockwise : ui.clockwise;
  return describe(getNames(cubeSize)[notation.replace("'", "")]);
};

// nextMove: of the solution that the user follows. A half turn is its key, twice. The
// other keys only say so, as one wrong key would be the end of the solution.
const TurnButtons = ({
  disabled = false,
  isNarrow = false,
  hasFastLayers = false,
  isComputer = false,
  cubeSize = 3,
  layers: chosenLayers = getLayers(cubeSize, hasFastLayers, isComputer),
  turnMode,
  nextMove,
}) => {
  const writeMoves = useWriteMoves();
  const threeAppActions = useThreeAppActions();
  // A set, as some of the fast layers are wide already.
  const layers = new Set(
    [...chosenLayers].map((layer) => widenTurn(layer, turnMode))
  );
  const [isWarning, setIsWarning] = useState(false);
  // The sides at the back of a Megaminx only have a key when they are needed.
  const nextLayer = nextMove?.replace(/2?'?$/, "");
  if (Array.isArray(chosenLayers) && nextLayer) layers.add(nextLayer);
  const isSquare1 = cubeSize === SQUARE1;
  const notations = isSquare1
    ? Object.keys(SQUARE1_KEYS)
    : [...layers].flatMap((layer) => [layer, `${layer}'`]);
  const write = (notation) =>
    isSquare1 ? SQUARE1_KEYS[notation] : writeMoves(notation);

  const nextKey =
    nextMove && isSquare1
      ? getKeyOfMove(nextMove)
      : nextMove?.replace(/2(?='?$)/, "");
  const hasNext = notations.includes(nextKey);

  const press = (notation) => {
    const isWrong = hasNext && notation !== nextKey;
    setIsWarning(isWrong);
    if (!isWrong) threeAppActions.turn(notation);
  };

  return (
    <>
      <StyledTurnButtons
        role="group"
        dir="ltr"
        aria-label={ui.turnTheCube}
        data-has-next={hasNext}
        data-narrow={isNarrow}
        data-wide={isSquare1}
        data-many={layers.size > MAX_IN_ROW}
        data-most={layers.size > MAX_IN_THREE_ROWS}
      >
        {notations.map((notation) => (
          <StyledMove
            key={notation}
            type="button"
            aria-label={ui.turn(write(notation))}
            title={describeTurn(notation, cubeSize)}
            data-next={notation === nextKey}
            data-letter={write(notation)[0]}
            data-long={notation.length > 2}
            disabled={disabled}
            onClick={() => press(notation)}
          >
            {write(notation)}
          </StyledMove>
        ))}
      </StyledTurnButtons>
      <CubeMessage
        isOpen={isWarning && hasNext}
        message={hasNext ? ui.turnKeys.wrong(writeMoves(nextMove)) : null}
        onClose={() => setIsWarning(false)}
      />
    </>
  );
};

export default TurnButtons;
