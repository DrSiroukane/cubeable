import { useMemo, useState } from "react";
import FlatFigure from "../ui/FlatFigure";
import { StyledFigure } from "../ui/Screen.styles";
import { findFigure, hasFigure } from "../lessons/caseFigure";
import { ui } from "../localization/words";
import PyramidPicture from "../puzzles/pyramid/PyramidPicture";
import {
  findPyramidFigure,
  hasPyramidFigure,
} from "../puzzles/pyramid/pyramidFigure";

const find = (cube, stageId) =>
  hasPyramidFigure(stageId)
    ? findPyramidFigure(cube, stageId)
    : findFigure(cube, stageId);

const Figure = ({ cube, stageId, isOnlyRead }) => {
  const found = useMemo(() => cube && find(cube, stageId), [cube, stageId]);
  // In the middle of the moves, it stays as it was before them.
  const [figure, setFigure] = useState(found);
  if (found && found !== figure) setFigure(found);
  if (!figure || (isOnlyRead && figure.isFinished)) return null;
  return (
    <StyledFigure>
      {figure.pyramid ? (
        <PyramidPicture
          pyramid={figure.pyramid}
          shown={figure.shown}
          hasWays={figure.hasWays}
          label={ui.topFromAbove}
        />
      ) : (
        <FlatFigure figure={figure} />
      )}
    </StyledFigure>
  );
};

// The top layer from above, in a corner beside the cube.
// view: what the screen is about. Until it is shown, the player is still about the
// previous one.
// isOnlyRead: there is nothing to do, so a finished cube needs no picture.
const CaseFigure = ({ playerState, view, viewKey, stageId, isOnlyRead }) =>
  (hasFigure(stageId) || hasPyramidFigure(stageId)) && (
    <Figure
      key={viewKey}
      cube={playerState.shownCase === view ? playerState.cube : null}
      stageId={stageId}
      isOnlyRead={isOnlyRead}
    />
  );

export default CaseFigure;
