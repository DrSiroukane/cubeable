// Here the user types in the colours of a real pyramid, Skewb or Megaminx, side after side.
import { useState } from "react";
import { RotateRight as TurnIcon } from "@mui/icons-material";
import { Button, Typography } from "@mui/material";
import { StyledLessonText } from "../../ui/LessonPanel.styles";
import LessonText from "../../ui/LessonText";
import { StyledRow } from "../../ui/Screen.styles";
import { own } from "../../localization/words";
import { asButton } from "../../ui/asButton";
import { Sign } from "../../ui/signs/Sign";
import BigSide from "./BigSide";
import { StyledBigRow, StyledSides } from "./OwnBySides.styles";
import { StyledHowTo, StyledOwnButtons } from "./OwnCubeScreen.styles";
import { ColourButtons } from "./SideEditor";
import { getPaint } from "../../ui/paint";

// The lines in a drawing, for one that has smaller numbers than the others.
const scaleLines = (scale = 1) => ({ "--line-scale": scale });

const AllSides = ({ puzzle, names, stickers, side, wrongSpots, onSelect }) => (
  <StyledSides dir="ltr" style={scaleLines(puzzle.net.scale)}>
    <svg viewBox={puzzle.net.box} role="group" aria-label={own.allSides}>
      {puzzle.sides.map((one) => {
        const drawing = puzzle.net.draw(one);
        return (
          <g
            key={one}
            aria-label={names[one]}
            data-current={one === side}
            transform={`translate(${puzzle.net.places[one].join()})`}
            {...asButton(() => onSelect(one))}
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

const describeProblem = (
  { id, colour, count, needed },
  { problems },
  colours
) =>
  id === "tooMany"
    ? problems.tooMany(colours[colour], count, needed)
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
  // A Megaminx has more sides and colours than the others.
  const sideNames = words.sides ?? own.sides;
  const colourNames = { ...own.colours, ...words.colours };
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

  const tellProblem = (found) => {
    setProblem(found);
    const isHere = found.spots.some((spot) => puzzle.getSide(spot) === side);
    if (found.spots.length > 0 && !isHere) goTo(puzzle.getSide(found.spots[0]));
    setIsProblemTold(true);
  };

  // The first side after this one with something missing, or simply the next one.
  const goOn = () => {
    // Who has read it already can go on all the same.
    const early = toldProblem ? null : puzzle.findEarly?.(stickers);
    if (early) {
      tellProblem(early);
      return;
    }
    const others = [
      ...sides.slice(sideIndex + 1),
      ...sides.slice(0, sideIndex),
    ];
    goTo(others.find((one) => !isSideFull(one)) ?? others[0]);
  };

  const paint = (colour) => {
    if (chosenSpot === null || puzzle.isFixed?.(chosenSpot)) return;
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
    if (found) {
      tellProblem(found);
      return;
    }
    setProblem(null);
    onSolve();
  };

  const getTitle = () => {
    if (toldProblem) return own.problems.title;
    if (repair) return repair.isMoved ? own.moved.title : own.turned.title;
    return words.sideTitle(sideIndex + 1, sideNames[side]);
  };

  const getText = () => {
    if (toldProblem) return describeProblem(toldProblem, words, colourNames);
    if (repair) {
      const names = repair.sides.map((one) => sideNames[one]);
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
        names={sideNames}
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
          sideNames={sideNames}
          colourNames={colourNames}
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
        names={colourNames}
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
