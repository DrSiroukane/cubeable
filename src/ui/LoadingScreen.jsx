import { Button, CircularProgress, Stack, Typography } from "@mui/material";
import { app } from "../localization/words";

// While a screen is on its way. The browser may remember that a file did not come, so
// only loading the page again helps then.
const LoadingScreen = ({ hasFailed }) => (
  <Stack
    role="status"
    spacing={2}
    sx={{
      minHeight: "100dvh",
      p: 3,
      boxSizing: "border-box",
      alignItems: "center",
      justifyContent: "center",
      textAlign: "center",
    }}
  >
    {hasFailed ? (
      <Stack
        spacing={2}
        sx={{
          maxWidth: "24rem",
          p: 3,
          borderRadius: "var(--radius-lg)",
          backgroundColor: "var(--surface)",
          border: "1px solid var(--border)",
          boxShadow: "var(--shadow-card)",
        }}
      >
        <Typography>{app.loading.failed}</Typography>
        <Button
          variant="contained"
          sx={{ minHeight: 44 }}
          onClick={() => window.location.reload()}
        >
          {app.loading.again}
        </Button>
      </Stack>
    ) : (
      <CircularProgress aria-label={app.loading.title} />
    )}
  </Stack>
);

export default LoadingScreen;
