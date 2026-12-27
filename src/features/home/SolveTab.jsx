import { Card, CardActionArea, Typography } from "@mui/material";
import { NORMAL_PUZZLES } from "../../lessons/lessons";
import { app } from "../../localization/words";
import { StyledPuzzleHeader, StyledTiles } from "../../ui/Home.styles";
import PuzzleIcon from "../../ui/PuzzleIcon";

// The screens of this tab, and the picture of each.
const TILES = [
  { id: "own", puzzle: 3 },
  ...NORMAL_PUZZLES.map((puzzle) => ({ id: `cube${puzzle}`, puzzle })),
  { id: "example", puzzle: 3 },
];

const SolveTab = ({ onOpenScreen }) => (
  <StyledTiles>
    {TILES.map(({ id, puzzle }) => (
      <Card key={id}>
        <CardActionArea onClick={() => onOpenScreen(id)}>
          <StyledPuzzleHeader>
            <PuzzleIcon puzzle={puzzle} />
            <div>
              <Typography variant="h6" component="h2">
                {app.screens[id].title}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {app.screens[id].details}
              </Typography>
            </div>
          </StyledPuzzleHeader>
        </CardActionArea>
      </Card>
    ))}
  </StyledTiles>
);

export default SolveTab;
