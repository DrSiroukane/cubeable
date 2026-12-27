import { Card, CardContent, Typography } from "@mui/material";
import { app } from "../../localization/words";
import FeedbackButton from "./FeedbackButton";
import { isFeedbackOn } from "./form";

const FeedbackCard = ({ step }) =>
  isFeedbackOn() && (
    <Card>
      <CardContent>
        <Typography variant="h6" component="h2">
          {app.feedback.title}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
          {app.feedback.text}
        </Typography>
        <FeedbackButton step={step} variant="outlined" sx={{ minHeight: 44 }}>
          {app.feedback.open}
        </FeedbackButton>
      </CardContent>
    </Card>
  );

export default FeedbackCard;
