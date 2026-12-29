import { useSyncExternalStore } from "react";
import {
  Button,
  Card,
  CardContent,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from "@mui/material";
import { trainer } from "../../localization/words";
import LetterKeys from "./LetterKeys";
import { SETUP_KINDS, getSetupCases, isPairLearned } from "./trainerCases";
import {
  chooseSetupKind,
  chooseSetupLetters,
  getSetupLetters,
  getTrainerState,
  subscribeToTrainer,
} from "./trainerResults";

const KindPicker = ({ kind }) => (
  <ToggleButtonGroup
    exclusive
    fullWidth
    size="small"
    color="primary"
    value={kind}
    aria-label={trainer.setups.kind}
    sx={{ mb: 1.5 }}
    onChange={(_event, value) => value && chooseSetupKind(value)}
  >
    {SETUP_KINDS.map((each) => (
      <ToggleButton
        key={each}
        value={each}
        sx={{ minHeight: 44, lineHeight: 1.3, textTransform: "none" }}
      >
        {trainer.setups.kinds[each]}
      </ToggleButton>
    ))}
  </ToggleButtonGroup>
);

// The turns before and after the swap, for those who solve a 3x3 blindfolded.
const SetupCard = ({ onStart }) => {
  const { results, setupKind } = useSyncExternalStore(
    subscribeToTrainer,
    getTrainerState
  );
  const chosen = getSetupLetters();
  const cases = getSetupCases(setupKind, chosen);
  const numLearned = cases.filter(({ id }) =>
    isPairLearned(results[id])
  ).length;

  return (
    <Card>
      <CardContent>
        <Typography variant="h6" component="h2">
          {trainer.setups.title}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
          {trainer.setups.intro}
        </Typography>
        <KindPicker kind={setupKind} />
        <LetterKeys
          label={trainer.setups.letters}
          columns={7}
          letters={getSetupCases(setupKind)
            .map(({ letters }) => letters)
            .sort()}
          chosen={chosen}
          getChosen={getSetupLetters}
          onChange={chooseSetupLetters}
        />
        <Typography variant="body2" color="text.secondary" sx={{ my: 1.5 }}>
          {chosen === "" && `${trainer.setups.allLetters} `}
          {trainer.setups.learned(numLearned, cases.length)}
        </Typography>
        <Button
          fullWidth
          size="large"
          variant="contained"
          sx={{ minHeight: 48 }}
          onClick={onStart}
        >
          {trainer.setups.start}
        </Button>
      </CardContent>
    </Card>
  );
};

export default SetupCard;
