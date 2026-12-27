import styled from "@emotion/styled";
import { Typography } from "@mui/material";
import { ui } from "../localization/words";
import { useHasKeys } from "../ui/wide";

const StyledKeys = styled.div`
  font-size: 0.875rem;

  dl {
    width: fit-content;
    margin: 0.5rem 0 0;
    display: grid;
    grid-template-columns: auto auto;
    align-items: center;
    gap: 0.5rem 0.75rem;
  }
  dd {
    margin: 0;
  }
  kbd {
    display: inline-block;
    min-width: 1.65rem;
    box-sizing: border-box;
    padding: 0.125rem 0.4rem;
    border: 1px solid var(--border-strong);
    border-radius: 0.375rem;
    background: var(--key);
    box-shadow: 0 2px 0 var(--key-lip);
    font: inherit;
    font-weight: 600;
    text-align: center;
  }
`;

const Row = ({ keys, children }) => (
  <>
    <dt dir="ltr">
      {keys.map((key) => (
        <span key={key}>
          <kbd>{key}</kbd>{" "}
        </span>
      ))}
    </dt>
    <dd>{children}</dd>
  </>
);

// The keys that nobody would find otherwise. An arrow key goes the way that it shows,
// also in a language that is written from right to left.
// hasTurns: whether the cube can be turned now.
const Help = ({
  hasTurns = false,
  hasCornerTurns = false,
  isSquare1 = false,
}) => (
  <StyledKeys data-keys-help>
    <Typography variant="body2" component="h2" sx={{ fontWeight: 700 }}>
      {ui.keysHelp.title}
    </Typography>
    <dl>
      {hasTurns && (
        <>
          {isSquare1 && <Row keys={["U", "D"]}>{ui.keysHelp.turnLayer}</Row>}
          {!isSquare1 && (
            <Row keys={["R", "U", hasCornerTurns ? "L" : "F"]}>
              {hasCornerTurns ? ui.keysHelp.turnCorner : ui.keysHelp.turn}
            </Row>
          )}
          <Row keys={["Shift", isSquare1 ? "U" : "R"]}>
            {ui.keysHelp.otherWay}
          </Row>
          {isSquare1 && <Row keys={["/", "R"]}>{ui.keysHelp.slash}</Row>}
        </>
      )}
      <Row keys={["←", "→"]}>{ui.keysHelp.oneMove}</Row>
      <Row keys={[ui.keysHelp.space]}>{ui.keysHelp.play}</Row>
    </dl>
  </StyledKeys>
);

const KeysHelp = (props) => useHasKeys() && <Help {...props} />;

export default KeysHelp;
