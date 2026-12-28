// One side of a real cube to type in, and the colours for it.
import { own } from "../../localization/words";
import { SignOfButton } from "../../ui/signs/Sign";
import { StyledColours, StyledSide } from "./OwnCubeScreen.styles";
import { COLOURS, isFixedCentre } from "./facelets";
import { getPaint } from "../../ui/paint";

// spots: the stickers of this side. spot: the one that gets the next colour.
export const SideEditor = ({
  stickers,
  cubeSize,
  side,
  spots,
  spot,
  wrongSpots = [],
  isSmall = false,
  onChoose,
}) => (
  <StyledSide
    dir="ltr"
    role="group"
    aria-label={own.sides[side]}
    data-size={cubeSize}
    data-small={isSmall}
    style={{ gridTemplateColumns: `repeat(${cubeSize}, auto)` }}
  >
    {spots.map((one, index) => (
      <button
        key={one}
        type="button"
        aria-label={own.sticker(
          index + 1,
          own.colours[stickers[one]] ?? own.noColour
        )}
        aria-pressed={one === spot}
        data-empty={!stickers[one]}
        data-wrong={wrongSpots.includes(one)}
        disabled={isFixedCentre(one, cubeSize)}
        style={getPaint(stickers[one])}
        onClick={() => onChoose(one)}
      >
        <SignOfButton letter={stickers[one]} />
      </button>
    ))}
  </StyledSide>
);

// getNumLeft: how many stickers of a colour are missing, if that matters.
export const ColourButtons = ({
  colours = COLOURS,
  names = own.colours,
  getNumLeft,
  onPaint,
}) => (
  <StyledColours
    role="group"
    aria-label={own.chooseColour}
    data-count={colours.length}
  >
    {colours.map((colour) => {
      const name = names[colour];
      const numLeft = getNumLeft?.(colour);
      return (
        <button
          key={colour}
          type="button"
          aria-label={getNumLeft ? own.colourLeft(name, numLeft) : name}
          data-over={numLeft < 0}
          style={getPaint(colour)}
          onClick={() => onPaint(colour)}
        >
          <SignOfButton letter={colour} />
          {numLeft}
        </button>
      );
    })}
  </StyledColours>
);
