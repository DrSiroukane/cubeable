import { Button, Typography } from "@mui/material";
import { StyledLessonText } from "../../ui/LessonPanel.styles";
import FinishedStage from "../../cube/FinishedStage";
import LessonText from "../../ui/LessonText";
import {
  StyledButtonRows,
  StyledControls,
  StyledPanel,
  StyledRow,
  StyledWords,
} from "../../ui/Screen.styles";
import { getGroupIndex } from "../../solvers/moveGroups";
import { findFinishedStage } from "../../solvers/pauses";
import { own } from "../../localization/words";
import BigSide from "./BigSide";
import { ColourButtons, SideEditor } from "./SideEditor";
import { looksBroken } from "../../cube/checks";
import { getSpots, hasFixedCentres, readStickers } from "./facelets";
import { PYRAMID_TO_TYPE } from "./pyramidSides";
import { getWordsOf } from "../../puzzles/puzzles";
import { PYRAMID } from "../../puzzles/pyramid/pyramidMoves";

const CENTRES = { 2: [], 3: [4], 4: [5, 6, 9, 10], 5: [12] };

// The centres say how to hold it, as soon as a 4x4 has them. A 2x2 has none, and those of
// a 5x5 never move.
const describeHold = (cube, cubeSize) => {
  const words = getWordsOf(own, cubeSize);
  if (words) return words.check.holdMini;
  const stickers = readStickers(cube, cubeSize);
  const [front, top] = [..."FU"].map((face) => {
    const spots = getSpots(cubeSize, face);
    const colours = CENTRES[cubeSize].map((place) => stickers[spots[place]]);
    return new Set(colours).size === 1 ? colours[0] : null;
  });
  if (!front || !top) return own.check.holdMini;
  return own.check.hold(own.holdColours[front], own.holdColours[top]);
};

const isBroken = ({ solutionParts, notations, position }) => {
  if (solutionParts.length === 0) return false;
  const groups = solutionParts.map(({ moves }) => moves);
  const index = getGroupIndex(groups, {
    notations,
    currentIndex: position - 1,
  });
  return looksBroken(solutionParts[index]);
};

const describeSlip = ({ id, moves, needed }, { slips }) =>
  (slips[id] ?? own.check.slips[id])(moves, needed);

const hasSmallLetter = ({ moves = "", needed = "" }) =>
  /[ulrb]/.test(`${moves} ${needed}`);

const LAYERS = [
  ["inner", /^2/],
  ["three", /^3/],
  ["two", /^[udlrfb]/],
];

// How many layers belong to the moves of a 4x4 or a 5x5, if somebody took too few or too
// many of them.
const describeLayers = ({ id, moves, needed }) => {
  if (id !== "instead") return null;
  const names = [moves, needed].map((move) => move.replace(/['2]$/, ""));
  return LAYERS.flatMap(([kind, pattern]) => {
    const name = names.find((one) => pattern.test(one));
    return name ? [own.check.layers[kind](name)] : [];
  }).join(" ");
};

const TypedSide = ({ cubeSize, talk, side, spots, onChoose }) => {
  const spot = talk.spot ?? spots.find((one) => !talk.typed[one]);
  return cubeSize === PYRAMID ? (
    <BigSide
      puzzle={PYRAMID_TO_TYPE}
      stickers={talk.typed}
      side={side}
      chosenSpot={spot}
      isSmall
      onChoose={onChoose}
    />
  ) : (
    <SideEditor
      stickers={talk.typed}
      cubeSize={cubeSize}
      side={side}
      spots={spots}
      spot={spot}
      isSmall
      onChoose={onChoose}
    />
  );
};

// The questions and the help while somebody solves a real cube. realCube comes from
// useRealCube.
const RealCubeCheck = ({
  realCube,
  playerState,
  cubeSize,
  onChangeColours,
}) => {
  const { mode, talk, isAtStart, isAtEnd, side, spots } = realCube;
  const { canFindSlip, canCheck, isFull } = realCube;
  const { changeColours, check: checkOfPuzzle } = {
    ...own,
    ...getWordsOf(own, cubeSize),
  };
  const check = { ...own.check, ...checkOfPuzzle };
  const hold = describeHold(playerState.cube, cubeSize);

  const describe = () => {
    switch (mode) {
      case "help":
        return { title: check.helpTitle, texts: [hold, check.help] };
      case "type":
        return {
          title: check.typeTitle,
          texts: [canCheck && !isFull ? check.enough : check.sides[side]],
        };
      case "found":
        return {
          title: check.foundTitle,
          texts: [
            describeSlip(talk.slip, check),
            // Only a pyramid has small letters that need words.
            check.smallLetter && hasSmallLetter(talk.slip) && check.smallLetter,
            cubeSize > 3 && describeLayers(talk.slip),
            check.found,
          ].filter(Boolean),
        };
      case "lost":
        return {
          title: check.lostTitle,
          texts: [canFindSlip ? check.lost : check.lostWithoutCentres],
        };
      default:
        if (isAtEnd) return { title: check.endTitle, texts: [check.look] };
        return {
          title: check.title,
          texts: [
            isAtStart && !hasFixedCentres(cubeSize)
              ? check.holdMiniAtStart
              : hold,
            isBroken(playerState) ? check.broken : check.look,
          ],
        };
    }
  };

  const renderButtons = () => {
    switch (mode) {
      case "help":
        return (
          <>
            <Button onClick={realCube.seeAgain}>{check.seeAgain}</Button>
            <Button onClick={realCube.askForSide}>
              {check.stillDifferent}
            </Button>
            <Button variant="contained" onClick={realCube.confirm}>
              {check.nowSame}
            </Button>
          </>
        );
      case "type":
        return (
          <>
            <Button onClick={realCube.askForHelp}>{check.back}</Button>
            <Button
              variant="contained"
              disabled={!canCheck}
              onClick={realCube.checkSide}
            >
              {check.findIt}
            </Button>
          </>
        );
      case "found":
        return (
          <>
            <Button onClick={realCube.refuseSlip}>{check.notMine}</Button>
            <Button variant="contained" onClick={realCube.acceptSlip}>
              {check.mine}
            </Button>
          </>
        );
      case "lost":
        return (
          <>
            {canFindSlip && (
              <Button onClick={realCube.askForSide}>{check.tryAgain}</Button>
            )}
            <Button variant="contained" onClick={onChangeColours}>
              {canFindSlip ? check.typeAll : changeColours}
            </Button>
          </>
        );
      default:
        return (
          <>
            <Button onClick={isAtStart ? onChangeColours : realCube.askForHelp}>
              {isAtStart ? changeColours : check.different}
            </Button>
            <Button variant="contained" onClick={realCube.confirm}>
              {isAtEnd ? check.solved : check.same}
            </Button>
          </>
        );
    }
  };

  const { title, texts } = describe();
  const finished = mode === "ask" && findFinishedStage(playerState);
  return (
    <StyledPanel data-real-cube={mode}>
      <StyledWords aria-live="polite">
        {finished && <FinishedStage stage={finished} />}
        <Typography variant="h6" component="h1">
          {title}
        </Typography>
        <StyledLessonText>
          {texts.map((text) => (
            <p key={text}>
              <LessonText>{text}</LessonText>
            </p>
          ))}
        </StyledLessonText>
      </StyledWords>
      <StyledControls>
        {mode === "type" && (
          <>
            <TypedSide
              cubeSize={cubeSize}
              talk={talk}
              side={side}
              spots={spots}
              onChoose={realCube.chooseSpot}
            />
            <ColourButtons
              colours={realCube.colours}
              onPaint={realCube.paint}
            />
          </>
        )}
        <StyledButtonRows>
          <StyledRow data-spread="true">{renderButtons()}</StyledRow>
        </StyledButtonRows>
      </StyledControls>
    </StyledPanel>
  );
};

export default RealCubeCheck;
