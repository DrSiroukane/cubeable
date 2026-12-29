import { useSyncExternalStore } from "react";
import { own, ui } from "../localization/words";
import { StyledHoldPicker } from "./HoldPicker.styles";
import {
  COLOURS,
  chooseFront,
  chooseTop,
  getFronts,
  getHold,
  subscribeToHold,
} from "./hold";
import { getPaint } from "./paint";
import { SignOfButton } from "./signs/Sign";

const Row = ({ title, colours, chosen, onChoose }) => (
  <div role="group" aria-label={title}>
    <span aria-hidden="true">{title}</span>
    <div>
      {colours.map((colour) => (
        <button
          key={colour}
          type="button"
          aria-label={own.colours[colour]}
          title={own.colours[colour]}
          aria-pressed={colour === chosen}
          style={getPaint(colour)}
          onClick={() => onChoose(colour)}
        >
          <SignOfButton letter={colour} />
        </button>
      ))}
    </div>
  </div>
);

// Which colour is on top and which in front, for solving blindfolded.
const HoldPicker = () => {
  const { top, front } = useSyncExternalStore(subscribeToHold, getHold);
  const words = ui.blind.hold;
  return (
    <StyledHoldPicker>
      <h3>{words.title}</h3>
      <Row
        title={words.top}
        colours={COLOURS}
        chosen={top}
        onChoose={chooseTop}
      />
      <Row
        title={words.front}
        colours={getFronts(top)}
        chosen={front}
        onChoose={chooseFront}
      />
      <p>{words.help}</p>
    </StyledHoldPicker>
  );
};

export default HoldPicker;
