import { ToggleButton, ToggleButtonGroup } from "@mui/material";
import PuzzleIcon from "./home/PuzzleIcon";
import { getPuzzleName } from "./home/puzzleName";
import { ui } from "./lessons/words";

const isCube = (size) => typeof size === "number";

// A picture and a short name, as a small 4x4 looks much like a 5x5.
const CubeSizePicker = ({ sizes, value, onChange }) => (
  <ToggleButtonGroup
    exclusive
    fullWidth
    size="small"
    color="primary"
    value={value}
    aria-label={ui.whichCube}
    sx={{ mb: 1.5 }}
    onChange={(_event, size) => size && onChange(size)}
  >
    {sizes.map((size) => (
      <ToggleButton
        key={size}
        value={size}
        title={getPuzzleName(size)}
        // The name of a cube is all there.
        aria-label={isCube(size) ? undefined : getPuzzleName(size)}
        sx={{
          minHeight: 48,
          minWidth: 0,
          px: 0,
          py: 0.25,
          flexDirection: "column",
          gap: 0.25,
          fontSize: "0.6875rem",
          lineHeight: 1.2,
          whiteSpace: "nowrap",
          "& svg": { width: "1.625rem", height: "1.625rem" },
        }}
      >
        <PuzzleIcon puzzle={size} />
        {isCube(size) ? (
          ui.cubeSize(size)
        ) : (
          <span aria-hidden="true">{ui.shortNames[size]}</span>
        )}
      </ToggleButton>
    ))}
  </ToggleButtonGroup>
);

export default CubeSizePicker;
