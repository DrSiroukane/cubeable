import { ToggleButton, ToggleButtonGroup } from "@mui/material";
import PuzzleIcon from "./home/PuzzleIcon";
import { ui } from "./lessons/words";
import { getPuzzleName } from "./home/puzzleName";

// The others have a name and a picture.
const isCube = (size) => typeof size === "number";

const CubeSizePicker = ({ sizes, value, onChange }) => (
  <ToggleButtonGroup
    exclusive
    fullWidth
    size="small"
    color="primary"
    value={value}
    aria-label={ui.whichCube}
    sx={{
      mb: 1.5,
      // The usual grey is hard to read on the light screen.
      "& .MuiToggleButton-root:not(.Mui-selected)": { color: "text.secondary" },
    }}
    onChange={(_event, size) => size && onChange(size)}
  >
    {sizes.map((size) => (
      <ToggleButton
        key={size}
        value={size}
        sx={{ minHeight: 44, textTransform: "none" }}
        {...(!isCube(size) && {
          title: getPuzzleName(size),
          "aria-label": getPuzzleName(size),
          sx: { minHeight: 44, "& svg": { width: "1.5rem", height: "1.5rem" } },
        })}
      >
        {isCube(size) ? ui.cubeSize(size) : <PuzzleIcon puzzle={size} />}
      </ToggleButton>
    ))}
  </ToggleButtonGroup>
);

export default CubeSizePicker;
