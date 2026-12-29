import { useSyncExternalStore } from "react";
import { Button, Card, CardContent, Typography } from "@mui/material";
import { ALL_LETTERS, LETTER_SETS, hasEdges } from "../../solvers/blindLetters";
import { trainer } from "../../localization/words";
import LetterKeys from "./LetterKeys";
import { PAIR_CASES, isPairLearned } from "./trainerCases";
import {
  chooseFirstLetters,
  getFirstLetters,
  getTrainerState,
  subscribeToTrainer,
} from "./trainerResults";

// Two letters at once, for those who solve blindfolded.
const PairCard = ({ letterKind, onStart }) => {
  const { results } = useSyncExternalStore(subscribeToTrainer, getTrainerState);
  const chosen = getFirstLetters(letterKind);
  const pairs = PAIR_CASES.filter(
    (pair) => pair.letterKind === letterKind && chosen.includes(pair.letters[0])
  );
  const numLearned = pairs.filter(({ id }) =>
    isPairLearned(results[id])
  ).length;

  return (
    <Card>
      <CardContent>
        <Typography variant="h6" component="h2">
          {trainer.pairs.titles[letterKind]}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
          {trainer.pairs.intros[letterKind]}
        </Typography>
        <LetterKeys
          label={trainer.pairs.firstLetters}
          columns={hasEdges(letterKind) ? 8 : 7}
          letters={ALL_LETTERS.filter(
            (letter) => !LETTER_SETS[letterKind].isOfStart(letter)
          )}
          chosen={chosen}
          getChosen={() => getFirstLetters(letterKind)}
          onChange={(letters) => chooseFirstLetters(letterKind, letters)}
        />
        <Typography variant="body2" color="text.secondary" sx={{ my: 1.5 }}>
          {trainer.pairs.learned(numLearned, pairs.length)}
        </Typography>
        <Button
          fullWidth
          size="large"
          variant="contained"
          disabled={pairs.length === 0}
          sx={{ minHeight: 48 }}
          onClick={onStart}
        >
          {trainer.pairs.start}
        </Button>
      </CardContent>
    </Card>
  );
};

export default PairCard;
