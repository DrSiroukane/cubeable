import { CircularProgress, Stack } from "@mui/material";
import { app } from "../localization/words";
import FailedCard from "./FailedCard";

// While a screen is on its way. The browser may remember that a file did not come, so
// only loading the page again helps then.
const LoadingScreen = ({ hasFailed }) =>
  hasFailed ? (
    <FailedCard
      text={app.loading.failed}
      button={app.loading.again}
      onGoOn={() => window.location.reload()}
    />
  ) : (
    <Stack
      role="status"
      sx={{
        minHeight: "100dvh",
        p: 3,
        boxSizing: "border-box",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <CircularProgress aria-label={app.loading.title} />
    </Stack>
  );

export default LoadingScreen;
