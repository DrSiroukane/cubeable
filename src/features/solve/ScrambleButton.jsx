import { useState } from "react";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Typography,
} from "@mui/material";
import { ui } from "../../localization/words";
import { getWordsOf } from "../../puzzles/puzzles";
import ScrambleText from "../timer/ScrambleText";

// Shows the scramble, for who wants to solve the same one with a real cube.
const ScrambleButton = ({ cubeSize, scramble, onShow, onUnmix }) => {
  const [isOpen, setIsOpen] = useState(false);
  const words = ui.mix;
  const close = () => setIsOpen(false);
  return (
    <>
      <Button
        aria-haspopup="dialog"
        onClick={() => {
          onShow();
          setIsOpen(true);
        }}
      >
        {words.show}
      </Button>
      <Dialog
        open={isOpen}
        fullWidth
        maxWidth="xs"
        // On a phone, the lines of a Megaminx need all the room.
        slotProps={{ paper: { sx: { width: "calc(100% - 1rem)", mx: 1 } } }}
        onClose={close}
      >
        <DialogTitle sx={{ px: { xs: 2, sm: 3 } }}>{words.title}</DialogTitle>
        <DialogContent sx={{ px: { xs: 2, sm: 3 } }}>
          <Typography variant="body2" sx={{ mb: 2 }}>
            {getWordsOf(words.howToHold, cubeSize) ?? words.howToHold.cube}
          </Typography>
          <ScrambleText
            cubeSize={cubeSize}
            scramble={scramble}
            label={words.title}
          />
          <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
            {words.compare}
          </Typography>
        </DialogContent>
        <DialogActions sx={{ flexWrap: "wrap" }}>
          <Button onClick={() => onUnmix() && close()}>{words.unmix}</Button>
          <Button variant="contained" onClick={close}>
            {words.close}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default ScrambleButton;
