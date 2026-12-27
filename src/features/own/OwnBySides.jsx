// Here the user types in the colours of a real pyramid or Skewb, side after side.
import { useState } from "react";
import { RotateRight as TurnIcon } from "@mui/icons-material";
import { Button, Typography } from "@mui/material";
import { StyledLessonText } from "../../ui/LessonPanel.styles";
import LessonText from "../../ui/LessonText";
import { StyledRow } from "../../ui/Screen.styles";
import { own } from "../../localization/words";
import { Sign } from "../../ui/signs/Sign";
import { StyledBigRow, StyledBigSide, StyledSides } from "./OwnBySides.styles";
import { StyledHowTo, StyledOwnButtons } from "./OwnCubeScreen.styles";
import { ColourButtons } from "./SideEditor";
import { getPaint } from "../../ui/paint";

const AllSides = ({ puzzle, stickers, side, wrongSpots, onSelect }) => (
  <StyledSides dir="ltr">
    <svg viewBox={puzzle.net.box} role="group" aria-label={own.allSides}>
      {puzzle.sides.map((one) => {
        const drawing = puzzle.net.draw(one);
        return (
          <g
            key={one}
            role="button"
            aria-label={own.sides[one]}
            data-current={one === side}
            transform={`translate(${puzzle.net.places[one].join()})`}
            onClick={() => onSelect(one)}
          >
            {puzzle.getSpots(one).map((spot) => {
              const { points, middle } =
                drawing.stickers[puzzle.getPlace(spot)];
              return (
                <g key={spot}>
                  <polygon
                    points={points}
                    data-wrong={wrongSpots.includes(spot)}
                    fill={getPaint(stickers[spot]).background}
                  />
                  <Sign
                    letter={stickers[spot]}
                    x={middle[0]}
                    y={middle[1]}
                    size={puzzle.signSize}
                  />
                </g>
              );
            })}
            <polygon data-frame points={drawing.whole} />
          </g>
        );
      })}
    </svg>
  </StyledSides>
);

const BigSide = ({
  puzzle,
  stickers,
  side,
  chosenSpot,
  wrongSpots,
  onChoose,
}) => {
  const drawing = puzzle.big.draw(side);
  return (
    <StyledBigSide dir="ltr" data-turns={Boolean(puzzle.turnSide)}>
      <svg viewBox={puzzle.big.box} role="group" aria-label={own.sides[side]}>
        <polygon data-body points={drawing.whole} />
        {puzzle.getSpots(side).map((spot, index) => {
          const { points, middle } = drawing.stickers[puzzle.getPlace(spot)];
          const colour = stickers[spot];
          return (
            <g
              key={spot}
              role="button"
              tabIndex={0}
              aria-label={own.sticker(
                index + 1,
                own.colours[colour] ?? own.noColour
              )}
              aria-pressed={spot === chosenSpot}
              data-empty={!colour}
              data-wrong={wrongSpots.includes(spot)}
              onClick={() => onChoose(spot)}
              onKeyDown={(event) => {
                if (![" ", "Enter"].includes(event.key)) return;
                event.preventDefault();
                onChoose(spot);
              }}
            >
              <polygon points={points} fill={getPaint(colour).background} />
              <Sign
                letter={colour}
                x={middle[0]}
                y={middle[1]}
                size={puzzle.signSize}
              />
            </g>
          );
        })}
      </svg>
    </StyledBigSide>
  );
};

const describeProblem = ({ id, colour, count, needed }, { problems }) =>
  id === "tooMany"
    ? problems.tooMany(own.colours[colour], count, needed)
    : (problems[id] ?? own.problems[id]);

// puzzle: its sides, how they are drawn and what can be wrong with it. getWords: what to
// say about it. onChange: gets all the stickers.
const OwnBySides = ({
  puzzle,
  getWords,
  stickers,
  onChange,
  onClear,
  onSolve,
}) => {
  const { sides, getSpots } = puzzle;
  const words = getWords();
  const [side, setSide] = useState(sides[0]);
  // The sticker that gets the next colour. By itself, it goes from one to the next.
  const [chosen, setChosen] = useState(null);
  const [problem, setProblem] = useState(null);
  // On the way to another side, how to hold it matters more. The marks stay.
  const [isProblemTold, setIsProblemTold] = useState(false);
  // What the app has put right by itself: { sides, isMoved }.
  const [repair, setRepair] = useState(null);

  const chosenSpot =
    chosen ?? getSpots(side).find((spot) => !stickers[spot]) ?? null;
  const wrongSpots = problem?.spots ?? [];
  const toldProblem = isProblemTold ? problem : null;
  const isFull = !stickers.includes(null);
  const sideIndex = sides.indexOf(side);
  const isSideFull = (one) => getSpots(one).every((spot) => stickers[spot]);

  const goTo = (one) => {
    setSide(one);
    setChosen(null);
    setIsProblemTold(false);
    setRepair(null);
  };

  // The first side after this one with something missing, or simply the next one.
  const goOn = () => {
    const others = [
      ...sides.slice(sideIndex + 1),
      ...sides.slice(0, sideIndex),
    ];
    goTo(others.find((one) => !isSideFull(one)) ?? others[0]);
  };

  const paint = (colour) => {
    if (chosenSpot === null) return;
    onChange(stickers.map((old, spot) => (spot === chosenSpot ? colour : old)));
    setChosen(null);
    setProblem(null);
    setRepair(null);
  };

  const turn = () => {
    onChange(puzzle.turnSide(stickers, side));
    setChosen(null);
    setProblem(null);
    setRepair(null);
  };

  const clear = () => {
    if (!window.confirm(words.confirmClear)) return;
    onClear();
    setProblem(null);
    goTo(sides[0]);
  };

  const solve = () => {
    const found = puzzle.findProblem(stickers);
    const together = found && puzzle.putTogether(stickers);
    if (together) {
      onChange(together.stickers);
      goTo(sides[0]);
      setProblem(null);
      setRepair(together);
      return;
    }
    setProblem(found);
    if (!found) {
      onSolve();
      return;
    }
    if (found.spots.length > 0) goTo(puzzle.getSide(found.spots[0]));
    setIsProblemTold(true);
  };

  const getTitle = () => {
    if (toldProblem) return own.problems.title;
    if (repair) return repair.isMoved ? own.moved.title : own.turned.title;
    return words.sideTitle(sideIndex + 1, own.sides[side]);
  };

  const getText = () => {
    if (toldProblem) return describeProblem(toldProblem, words);
    if (repair) {
      const names = repair.sides.map((one) => own.sides[one]);
      const text = repair.isMoved
        ? own.moved.text
        : own.turned.mini(names.join(own.comma));
      return `${text} ${words.solveNow}`;
    }
    return words.howToHold[side];
  };

  return (
    <>
      <AllSides
        puzzle={puzzle}
        stickers={stickers}
        side={side}
        wrongSpots={wrongSpots}
        onSelect={goTo}
      />
      <StyledHowTo data-wrong={Boolean(toldProblem)} aria-live="polite">
        <Typography variant="subtitle1" component="h2">
          {getTitle()}
        </Typography>
        <StyledLessonText>
          <LessonText>{getText()}</LessonText>
        </StyledLessonText>
      </StyledHowTo>
      <StyledBigRow>
        <BigSide
          puzzle={puzzle}
          stickers={stickers}
          side={side}
          chosenSpot={chosenSpot}
          wrongSpots={wrongSpots}
          onChoose={setChosen}
        />
        {puzzle.turnSide && (
          <Button disabled={!isSideFull(side)} onClick={turn}>
            <TurnIcon />
            {own.turnSide}
          </Button>
        )}
      </StyledBigRow>
      <ColourButtons
        colours={puzzle.colours}
        getNumLeft={(colour) =>
          puzzle.numOfColour - stickers.filter((one) => one === colour).length
        }
        onPaint={paint}
      />
      <StyledOwnButtons>
        <StyledRow data-spread="true">
          <Button onClick={clear}>{own.clear}</Button>
          {isFull ? (
            <Button variant="contained" onClick={solve}>
              {own.solve}
            </Button>
          ) : (
            <Button
              variant={isSideFull(side) ? "contained" : "outlined"}
              onClick={goOn}
            >
              {own.nextSide}
            </Button>
          )}
        </StyledRow>
      </StyledOwnButtons>
    </>
  );
};

export default OwnBySides;
