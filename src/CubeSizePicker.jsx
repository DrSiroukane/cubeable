import { ToggleButton, ToggleButtonGroup } from "@mui/material";
import PuzzleIcon from "./home/PuzzleIcon";
import { getPuzzleName } from "./home/puzzleName";
import { ui } from "./lessons/words";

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
    {sizes.map((size) => {
      const label = getPuzzleName(size);
      return (
        <ToggleButton
          key={size}
          value={size}
          title={label}
          aria-label={label}
          sx={{
            minHeight: 46,
            px: 0.25,
            "& svg": {
              width: "clamp(1.3rem, 5vw, 1.7rem)",
              height: "clamp(1.3rem, 5vw, 1.7rem)",
              opacity: 0.72,
              transition:
                "opacity var(--transition-fast), transform var(--transition-fast)",
            },
            "&:hover svg, &.Mui-selected svg": {
              opacity: 1,
            },
            "&.Mui-selected svg": {
              transform: "scale(1.06)",
            },
          }}
        >
          <PuzzleIcon puzzle={size} />
        </ToggleButton>
      );
    })}
  </ToggleButtonGroup>
);

export default CubeSizePicker;
