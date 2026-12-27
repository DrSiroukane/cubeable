import { Button } from "@mui/material";
import { getFeedbackLink, isFeedbackOn } from "./form";

// Opens the form in another tab, so that the lesson stays where it is.
const FeedbackButton = ({ step, children, ...props }) =>
  isFeedbackOn() && (
    <Button
      {...props}
      href={getFeedbackLink(step)}
      target="_blank"
      rel="noopener"
    >
      {children}
    </Button>
  );

export default FeedbackButton;
