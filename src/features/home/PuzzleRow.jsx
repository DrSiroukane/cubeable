import { ExpandMore as ExpandMoreIcon } from "@mui/icons-material";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  LinearProgress,
  Typography,
} from "@mui/material";
import PuzzleIcon from "../../ui/PuzzleIcon";
import { StyledPuzzleTitle } from "../../ui/Home.styles";
import { getPuzzleName } from "../../ui/puzzleName";

// A puzzle with its picture and how much of it is done, like on the Learn tab.
export const PuzzleTitle = ({ puzzle, details, part }) => (
  <StyledPuzzleTitle>
    <PuzzleIcon puzzle={puzzle} />
    <span>
      <Typography component="span">{getPuzzleName(puzzle)}</Typography>
      <Typography component="span" variant="body2" color="text.secondary">
        {details}
      </Typography>
      <LinearProgress
        component="span"
        variant="determinate"
        value={100 * part}
        aria-label={getPuzzleName(puzzle)}
      />
    </span>
  </StyledPuzzleTitle>
);

// The same as a row, which opens to show what belongs to it. A closed one keeps nothing,
// as all of them together are long.
const PuzzleRow = ({ children, ...props }) => (
  <Accordion
    disableGutters
    elevation={0}
    slotProps={{ transition: { unmountOnExit: true } }}
  >
    <AccordionSummary expandIcon={<ExpandMoreIcon />}>
      <PuzzleTitle {...props} />
    </AccordionSummary>
    <AccordionDetails sx={{ p: 0, borderTop: "1px solid var(--border)" }}>
      {children}
    </AccordionDetails>
  </Accordion>
);

export default PuzzleRow;
