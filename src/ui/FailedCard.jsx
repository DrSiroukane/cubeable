import { Button, Stack, Typography } from "@mui/material";

// Says what did not work, with one button to go on.
const FailedCard = ({ text, button, onGoOn, ...props }) => (
  <Stack
    role="alert"
    sx={{
      minHeight: "100dvh",
      p: 3,
      boxSizing: "border-box",
      alignItems: "center",
      justifyContent: "center",
      textAlign: "center",
    }}
    {...props}
  >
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
      <Typography>{text}</Typography>
      <Button variant="contained" sx={{ minHeight: 44 }} onClick={onGoOn}>
        {button}
      </Button>
    </Stack>
  </Stack>
);

export default FailedCard;
