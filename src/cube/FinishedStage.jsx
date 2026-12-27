import { Typography } from "@mui/material";
import { lessons, ui } from "../localization/words";

// Says what has just been solved. hasNext: the text of the next stage follows.
const FinishedStage = ({ stage, hasNext = false }) => (
  <Typography
    role="status"
    sx={{ mb: hasNext ? 1 : 0, color: "success.main", fontWeight: 700 }}
  >
    <span aria-hidden>✓ </span>
    {ui.finishedStage(lessons[stage].title)}
  </Typography>
);

export default FinishedStage;
