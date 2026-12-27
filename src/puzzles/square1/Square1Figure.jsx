// Both layers beside the 3D view, as nobody can see them at once there. It follows every move.
// On a phone, there is only room for them one above the other.
import { StyledFigure } from "../../ui/Screen.styles";
import { ui } from "../../localization/words";
import { useIsWide } from "../../ui/wide";
import Square1Picture from "./Square1Picture";
import { isSquare1 } from "./square1Moves";

const Figure = (props) => {
  const isWide = useIsWide();
  return (
    <StyledFigure data-is-wide={isWide}>
      <Square1Picture
        {...props}
        hasMiddle
        isWide={isWide}
        label={ui.bothLayers}
      />
    </StyledFigure>
  );
};

const Square1Figure = ({ pieces, ...props }) =>
  isSquare1(pieces) && <Figure pieces={pieces} {...props} />;

export default Square1Figure;
