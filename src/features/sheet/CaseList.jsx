import { useMemo } from "react";
import FlatFigure from "../../ui/FlatFigure";
import LessonText from "../../ui/LessonText";
import RealName from "../../ui/RealName";
import { findFigure, hasFigure } from "../../lessons/caseFigure";
import { getLessonName } from "../../lessons/realNames";
import { trainer } from "../../localization/words";
import { invertAlgorithm, makeCube } from "../../logic/moves3x3";
import { SQUARE1 } from "../../puzzles/square1/square1Moves";
import CaseIcon from "../trainer/CaseIcon";
import { isOwnShape } from "../trainer/useTrainerView";
import { StyledGroup, StyledInfoCard } from "./Sheet.styles";
import { findColours } from "./caseColours";
import { getShortName } from "./sheets";
import { getPlainTitle } from "../../localization/titles";

// Their yellow stickers look the same in several cases.
const WITH_COLOURS = ["topCorners", "winterTop"];

const Picture = ({ sheetCase }) => {
  const { stageId, algorithm, cubeSize } = sheetCase;
  const figure = useMemo(() => {
    if (isOwnShape(cubeSize)) return null;
    const cube = makeCube(invertAlgorithm(algorithm));
    if (WITH_COLOURS.includes(stageId)) return findColours(cube, stageId);
    return hasFigure(stageId) ? findFigure(cube, stageId) : null;
  }, [stageId, algorithm, cubeSize]);
  // With both layers, as the cases of a 2x2 need them.
  if (!figure) return <CaseIcon trainerCase={sheetCase} />;
  return <FlatFigure figure={figure} />;
};

// The cases of one lesson, framed as cards with a corner box to tick on paper.
const CaseList = ({ group: { lessonId, cases }, extraCard }) => (
  <StyledGroup data-group data-is-wide={cases[0].cubeSize === SQUARE1}>
    <h2>
      {getPlainTitle(lessonId)} <RealName>{getLessonName(lessonId)}</RealName>
    </h2>
    <ul>
      {cases.map((sheetCase) => {
        const { id, algorithm } = sheetCase;
        return (
          <li key={id}>
            <Picture sheetCase={sheetCase} />
            <div>
              <p>
                {trainer.cases[id]} <RealName>{getShortName(id)}</RealName>
              </p>
              <LessonText>{`\`${algorithm}\``}</LessonText>
            </div>
          </li>
        );
      })}
      {extraCard && (
        <StyledInfoCard as="li" data-info-card="true">
          <h3>{extraCard.title}</h3>
          <ul>
            {extraCard.items.map((item) => (
              <li key={item}>
                <LessonText>{item}</LessonText>
              </li>
            ))}
          </ul>
        </StyledInfoCard>
      )}
    </ul>
  </StyledGroup>
);

export default CaseList;
