import { Fragment, useSyncExternalStore } from "react";
import {
  Description as SheetIcon,
  ExpandMore as ExpandMoreIcon,
} from "@mui/icons-material";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Button,
  Card,
  CardContent,
  List,
  ListSubheader,
  Typography,
} from "@mui/material";
import {
  StyledCardButtons,
  StyledCardColumn,
  StyledCards,
  StyledPuzzleHeader,
} from "../../ui/Home.styles";
import PuzzleIcon from "../../ui/PuzzleIcon";
import StepRow from "../../ui/StepRow";
import { getPuzzleName } from "../../ui/puzzleName";
import { PUZZLES } from "../../lessons/lessons";
import { coach, sheet } from "../../localization/words";
import { OTHER_PUZZLES } from "../../puzzles/puzzles";
import { WIDE, useIsWide } from "../../ui/wide";
import { StyledTips } from "./Coach.styles";
import { getCoaching, subscribeToCoaching } from "./coaching";
import { SESSIONS, countMinutes } from "./sessions";

// On a phone, everything is in one column.
const AFTER_TIPS = { order: 1, [WIDE]: { order: 0 } };
const AT_THE_END = { order: 2, [WIDE]: { order: 0 } };

const SessionsCard = ({ puzzle, lastSession, onOpenScreen }) => {
  const sessions = SESSIONS.filter((session) => session.puzzle === puzzle);
  const firstFaster = sessions.find(({ isFaster }) => isFaster);
  return (
    <Card sx={AFTER_TIPS}>
      <StyledPuzzleHeader>
        <PuzzleIcon puzzle={puzzle} />
        <Typography variant="h6" component="h2">
          {getPuzzleName(puzzle)}
        </Typography>
      </StyledPuzzleHeader>
      <List disablePadding>
        {sessions.map((session, index) => (
          <Fragment key={session.id}>
            {session === firstFaster && (
              <ListSubheader disableSticky sx={{ pt: 1.5, lineHeight: 1.4 }}>
                {coach.faster}
              </ListSubheader>
            )}
            <StepRow
              title={`${index + 1}. ${coach.sessions[session.id].title}`}
              details={[
                coach.minutes(countMinutes(session)),
                ...(session.id === lastSession ? [coach.wasHere] : []),
              ].join(" · ")}
              onClick={() => onOpenScreen(`session-${session.id}`)}
            />
          </Fragment>
        ))}
      </List>
      <StyledCardButtons>
        <Button
          fullWidth
          startIcon={<SheetIcon />}
          sx={{ minHeight: 48 }}
          onClick={() => onOpenScreen(`sheet${puzzle}`)}
        >
          {sheet.open}
        </Button>
      </StyledCardButtons>
    </Card>
  );
};

// The first one is below the cubes, and the rest is in the other column.
const [firstOther, ...otherPuzzles] = OTHER_PUZZLES;

// The first page of a coach: what to do with a class, and nothing about own progress.
const TeachTab = ({ onOpenScreen }) => {
  const { session } = useSyncExternalStore(subscribeToCoaching, getCoaching);
  const isWide = useIsWide();
  const { before, more } = coach;

  const showSessions = (puzzle) => (
    <SessionsCard
      key={puzzle}
      puzzle={puzzle}
      lastSession={session}
      onOpenScreen={onOpenScreen}
    />
  );

  return (
    <>
      <Typography color="text.secondary">{coach.intro}</Typography>
      <StyledCards data-kind="tools">
        <StyledCardColumn>
          {showSessions(3)}
          {showSessions(2)}
          {showSessions(firstOther)}
          <Card sx={AT_THE_END}>
            <CardContent sx={{ pb: 0 }}>
              <Typography variant="h6" component="h2">
                {more.title}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {isWide ? more.text : coach.needsBigScreen}
              </Typography>
            </CardContent>
            {isWide &&
              PUZZLES.map((puzzle) => (
                <Button
                  key={puzzle}
                  sx={{ minHeight: 44, mx: 1 }}
                  onClick={() => onOpenScreen(`coach${puzzle}`)}
                >
                  {getPuzzleName(puzzle)}
                </Button>
              ))}
            <StyledCardButtons>
              <Button
                fullWidth
                sx={{ minHeight: 48 }}
                onClick={() => onOpenScreen("timer")}
              >
                {more.timer}
              </Button>
            </StyledCardButtons>
          </Card>
        </StyledCardColumn>
        <StyledCardColumn>
          <StyledTips>
            <Accordion
              defaultExpanded={!session}
              disableGutters
              sx={{ borderRadius: 1 }}
            >
              <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                <Typography variant="h6" component="h2">
                  {before.title}
                </Typography>
              </AccordionSummary>
              <AccordionDetails sx={{ pt: 0 }}>
                <ul>
                  {before.tips.map((tip) => (
                    <li key={tip}>{tip}</li>
                  ))}
                </ul>
              </AccordionDetails>
            </Accordion>
          </StyledTips>
          {otherPuzzles.map(showSessions)}
        </StyledCardColumn>
      </StyledCards>
    </>
  );
};

export default TeachTab;
