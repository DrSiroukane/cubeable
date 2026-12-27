// One side of a real pyramid or Skewb to type in, big enough to tap each sticker.
import { own } from "../../localization/words";
import { Sign } from "../../ui/signs/Sign";
import { getPaint } from "../../ui/paint";
import { StyledBigSide } from "./OwnBySides.styles";

// puzzle: how its sides are drawn. chosenSpot: the one that gets the next colour.
const BigSide = ({
  puzzle,
  stickers,
  side,
  chosenSpot,
  wrongSpots = [],
  isSmall = false,
  onChoose,
}) => {
  const drawing = puzzle.big.draw(side);
  return (
    <StyledBigSide
      dir="ltr"
      data-turns={Boolean(puzzle.turnSide)}
      data-small={isSmall}
    >
      <svg viewBox={puzzle.big.box} role="group" aria-label={own.sides[side]}>
        <polygon data-body points={drawing.whole} />
        {puzzle.getSpots(side).map((spot, index) => {
          const { points, middle } = drawing.stickers[puzzle.getPlace(spot)];
          const colour = stickers[spot];
          return (
            <g
              key={spot}
              role="button"
              tabIndex={0}
              aria-label={own.sticker(
                index + 1,
                own.colours[colour] ?? own.noColour
              )}
              aria-pressed={spot === chosenSpot}
              data-empty={!colour}
              data-wrong={wrongSpots.includes(spot)}
              onClick={() => onChoose(spot)}
              onKeyDown={(event) => {
                if (![" ", "Enter"].includes(event.key)) return;
                event.preventDefault();
                onChoose(spot);
              }}
            >
              <polygon points={points} fill={getPaint(colour).background} />
              <Sign
                letter={colour}
                x={middle[0]}
                y={middle[1]}
                size={puzzle.signSize}
              />
            </g>
          );
        })}
      </svg>
    </StyledBigSide>
  );
};

export default BigSide;
