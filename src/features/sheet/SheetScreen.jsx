import { useEffect, useMemo, useState } from "react";
import { Global, css } from "@emotion/react";
import { Print as PrintIcon } from "@mui/icons-material";
import { Button, TextField } from "@mui/material";
import FlatFigure from "../../ui/FlatFigure";
import LessonText from "../../ui/LessonText";
import TopBar from "../../ui/TopBar";
import { getBlindWords } from "../blind/blindWords";
import { getCoaching } from "../coach/coaching";
import { SESSIONS } from "../coach/sessions";
import RealName from "../../ui/RealName";
import { findFigure } from "../../lessons/caseFigure";
import { getSizeOfPuzzle, STEPS } from "../../lessons/lessons";
import { getProgress } from "../../lessons/progress";
import { getLevelName } from "../../lessons/realNames";
import {
  app,
  lessons as lessonTexts,
  sheet,
  ui,
} from "../../localization/words";
import { TipsProvider } from "../../localization/useWriteMoves";
import { makeCube } from "../../logic/moves3x3";
import PyramidPicture from "../../puzzles/pyramid/PyramidPicture";
import { CORNERS, PYRAMID } from "../../puzzles/pyramid/pyramidMoves";
import { ALL_PYRAMID_STICKERS } from "../../puzzles/pyramid/pyramidStages";
import SkewbPicture from "../../puzzles/skewb/SkewbPicture";
import { SKEWB } from "../../puzzles/skewb/skewbMoves";
import { ALL_SKEWB_STICKERS } from "../../puzzles/skewb/skewbStages";
import Square1Picture from "../../puzzles/square1/Square1Picture";
import {
  SQUARE1,
  makeCube as makeSquare1,
} from "../../puzzles/square1/square1Moves";
import CaseList from "./CaseList";
import CubePicture from "./CubePicture";
import LetterPage from "./LetterPage";
import Square1Key from "./Square1Key";
import {
  StyledCases,
  StyledGoal,
  StyledKey,
  StyledLegend,
  StyledLetters,
  StyledMainMoves,
  StyledPage,
  StyledPageHeader,
  StyledPrintRow,
  StyledSheetScreen,
} from "./Sheet.styles";
import { findKept } from "./sheetStages";
import { findOtherLetters, getSheetsOf } from "./sheets";
import { getPlainTitle } from "../../localization/titles";

const PAGE = css`
  @page {
    margin: 8mm 11mm;
  }

  @media print {
    :root[data-theme],
    :root[data-theme] body {
      /* The edges of the paper are dark otherwise. */
      color-scheme: light;
      background: #ffffff;
    }
  }
`;

const Moves = ({ children }) => <LessonText>{`\`${children}\``}</LessonText>;

const MainMoves = ({ moves, name }) => (
  <StyledMainMoves>
    <Moves>{moves}</Moves>
    {name && <small>{ui.algorithms[name]}</small>}
  </StyledMainMoves>
);

// lit: the names of the pieces that matter.
const Square1Case = ({ sheetCase, ...props }) => {
  const { setup, shown, lit, layers, hasMiddle } = sheetCase;
  const pieces = useMemo(() => makeSquare1(setup), [setup]);
  return (
    <Square1Picture
      pieces={pieces}
      shown={shown}
      layers={layers}
      hasMiddle={hasMiddle}
      lit={pieces.filter(({ name }) => lit?.includes(name)).map(({ id }) => id)}
      {...props}
    />
  );
};

const Case = ({ stage, sheetCase, text }) => {
  const { setup, shown, moves, name, times, isLeft, open, hasWays, way } =
    sheetCase;
  const { size } = stage;
  const figure = useMemo(
    () => stage.isFlat && findFigure(makeCube(setup), stage.figureId),
    [stage, setup]
  );
  return (
    <figure data-flat={stage.isFlat}>
      {figure && <FlatFigure figure={figure} kept={findKept(figure)} />}
      {size === PYRAMID && (
        <PyramidPicture
          setup={setup}
          shown={shown}
          hasWays={hasWays}
          label={sheet.pyramid.picture}
        />
      )}
      {size === SKEWB && (
        <SkewbPicture
          setup={setup}
          shown={shown}
          way={way}
          label={sheet.skewb.picture}
        />
      )}
      {size === SQUARE1 && (
        <Square1Case
          sheetCase={sheetCase}
          isWide
          label={sheet.square1.picture}
        />
      )}
      {!figure && ![PYRAMID, SKEWB, SQUARE1].includes(size) && (
        <CubePicture
          setup={setup}
          shown={shown}
          isLeft={isLeft}
          open={open}
          size={size}
          label={sheet.cube}
        />
      )}
      <figcaption>
        {text}
        {name && (
          <>
            {" "}
            <b>{ui.algorithms[name]}</b>
          </>
        )}
        {times && (
          <>
            {" "}
            <b dir="ltr">×{times}</b>
          </>
        )}
        {moves && !name && (
          <div>
            <Moves>{moves}</Moves>
          </div>
        )}
      </figcaption>
    </figure>
  );
};

const Goal = ({ goal, size }) => {
  const text = goal.isBelow ? sheet.goalBelow : sheet.goal;
  return (
    <StyledGoal>
      {size === PYRAMID ? (
        <PyramidPicture
          setup={goal.setup}
          shown={goal.shown}
          view={goal.isBelow ? "below" : "above"}
          label={text}
        />
      ) : size === SKEWB ? (
        <SkewbPicture setup={goal.setup} shown={goal.shown} label={text} />
      ) : size === SQUARE1 ? (
        <Square1Case sheetCase={goal} hasCut={false} label={text} />
      ) : (
        <CubePicture
          setup={goal.setup}
          shown={goal.shown}
          isLeft={goal.isLeft}
          size={size}
          label={text}
        />
      )}
      <figcaption>{text}</figcaption>
    </StyledGoal>
  );
};

const Stage = ({ stage, title }) => {
  const { cases, points } = sheet.stages[stage.id];
  // Moves with a name are long, so they are not below a small picture.
  const mainMoves = [stage, ...stage.cases.filter(({ name }) => name)].filter(
    ({ moves }) => moves
  );
  return (
    <section data-layout={stage.layout}>
      <Goal goal={stage.goal} size={stage.size} />
      <div>
        <h2>{title}</h2>
        {mainMoves.map(({ moves, name }) => (
          <MainMoves key={moves} moves={moves} name={name} />
        ))}
        <ul>
          {points.map((point) => (
            <li key={point}>
              <LessonText>{point}</LessonText>
            </li>
          ))}
        </ul>
      </div>
      <StyledCases data-is-square={stage.cases.length === 4}>
        {stage.cases.map((sheetCase) => (
          <Case
            key={sheetCase.id}
            stage={stage}
            sheetCase={sheetCase}
            text={cases[sheetCase.id]}
          />
        ))}
      </StyledCases>
    </section>
  );
};

const SIDES = ["U", "D", "F", "B", "R", "L"];
const SEEN_SIDES = ["U", "F", "R"];
const RIGHT_LAYER = [
  ...["R", "UR", "DR", "FR", "RB"],
  ...["UFR", "URB", "DFR", "DRB"],
];

// A 2x2 has no centres, so all its stickers have colours.
const getSeen = (size) =>
  size === 2 ? ["UFR", "UFL", "UBR", "UBL", "DFR", "DFL", "DBR"] : SEEN_SIDES;

// What the letters mean, with pictures instead of long sentences.
const Key = ({ size }) => (
  <StyledKey>
    <CubePicture setup="" shown={getSeen(size)} size={size} hasLetters />
    <ul>
      {SIDES.map((side) => (
        <li key={side}>
          <LessonText>{`\`${side}\` ${sheet.letters[side]}`}</LessonText>
        </li>
      ))}
    </ul>
    {Object.entries(sheet.moves).map(([turn, text]) => (
      <figure key={turn}>
        <CubePicture setup="" shown={RIGHT_LAYER} size={size} turn={turn} />
        <figcaption>
          <LessonText>{text}</LessonText>
        </figcaption>
      </figure>
    ))}
  </StyledKey>
);

const RIGHT_CORNER = ["tDRF", "DRF", "DF", "DR", "RF"];
const RIGHT_TIP = ["tDRF"];

const PyramidKey = () => (
  <StyledKey>
    <PyramidPicture
      setup=""
      shown={ALL_PYRAMID_STICKERS}
      view="front"
      hasLetters
    />
    <ul>
      {Object.keys(CORNERS).map((letter) => (
        <li key={letter}>
          <LessonText>{`\`${letter}\` ${sheet.letters[letter]}`}</LessonText>
        </li>
      ))}
    </ul>
    {Object.entries(sheet.pyramid.moves).map(([turn, text]) => (
      <figure key={turn}>
        <PyramidPicture
          setup=""
          shown={turn === "tip" ? RIGHT_TIP : RIGHT_CORNER}
          view="front"
          turn={turn}
        />
        <figcaption>
          <LessonText>{text}</LessonText>
        </figcaption>
      </figure>
    ))}
  </StyledKey>
);

const RIGHT_HALF = ["R", "DRB", "URB", "DRF"];
const SKEWB_LAYERS = {
  corner: RIGHT_HALF,
  back: RIGHT_HALF,
  wheel: ALL_SKEWB_STICKERS,
};

const SkewbKey = () => (
  <StyledKey>
    <SkewbPicture setup="" shown={ALL_SKEWB_STICKERS} hasLetters />
    <ul>
      {Object.entries(sheet.skewb.letters).map(([letter, text]) => (
        <li key={letter}>
          <LessonText>{`\`${letter}\` ${text}`}</LessonText>
        </li>
      ))}
    </ul>
    {Object.entries(sheet.skewb.moves).map(([turn, text]) => (
      <figure key={turn}>
        <SkewbPicture setup="" shown={SKEWB_LAYERS[turn]} turn={turn} />
        <figcaption>
          <LessonText>{text}</LessonText>
        </figcaption>
      </figure>
    ))}
  </StyledKey>
);

const KEYS = {
  [PYRAMID]: PyramidKey,
  [SKEWB]: SkewbKey,
  [SQUARE1]: Square1Key,
};

// The same in a few lines, for who has read them often.
const Letters = ({ shown }) => {
  const { letters, moves, otherLetters, pyramid, skewb, square1 } = sheet;
  const own = {
    [PYRAMID]: { sides: Object.keys(CORNERS), letters, moves: pyramid.moves },
    [SKEWB]: {
      sides: Object.keys(skewb.allLetters),
      letters: skewb.allLetters,
      moves: skewb.allMoves,
    },
    [SQUARE1]: {
      sides: [],
      moves: [...Object.values(square1.moves), ...square1.signs],
    },
  }[shown.puzzle] ?? { sides: SIDES, letters, moves };
  return (
    <StyledLetters>
      {[
        ...own.sides.map((side) => `\`${side}\` ${own.letters[side]}`),
        ...Object.values(own.moves),
        ...findOtherLetters(shown).map(
          (letter) => `\`${letter}\` ${otherLetters[letter]}`
        ),
      ].map((text) => (
        <li key={text}>
          <LessonText>{text}</LessonText>
        </li>
      ))}
    </StyledLetters>
  );
};

const Legend = ({ texts }) => (
  <StyledLegend>
    {texts.map((text) => (
      <p key={text}>
        <LessonText>{text}</LessonText>
      </p>
    ))}
  </StyledLegend>
);

const hasOpenSide = ({ stages }) =>
  stages.some(({ cases }) => cases.some(({ open }) => open));

const KeyOf = ({ puzzle, size }) => {
  const Own = KEYS[puzzle] ?? Key;
  return <Own size={size} />;
};

const StagePage = ({ shown, page, index }) => (
  <>
    {index === 0 && !shown.isList && !shown.letters && (
      <KeyOf puzzle={shown.puzzle} size={page.stages[0].size} />
    )}
    <Legend
      texts={[
        ...sheet.legends[page.id],
        ...(hasOpenSide(page) ? [sheet.openSide] : []),
      ]}
    />
    {index === 0 && shown.letters && <Letters shown={shown} />}
    {page.stages.map((stage) => (
      <Stage
        key={stage.id}
        stage={stage}
        title={
          shown.isList ? getPlainTitle(stage.id) : lessonTexts[stage.id].title
        }
      />
    ))}
  </>
);

const ListPage = ({ shown, page, index }) => (
  <>
    {shown.pages.findIndex(({ groups }) => groups) === index && (
      <>
        <Legend texts={sheet.lists[shown.id]} />
        <Letters shown={shown} />
      </>
    )}
    {page.groups.map((group) => (
      <CaseList key={group.lessonId} group={group} />
    ))}
  </>
);

// With few cases, all of them are bigger, and with very few even more.
const MAX_FOR_BIG = 14;
const MAX_FOR_HUGE = 6;

const countCases = ({ groups }) => groups.flatMap(({ cases }) => cases).length;

// The sheets for solving blindfolded have the words of several levels.
const getTitle = ({ puzzle, level, letterKind }) =>
  letterKind ? app.blindPuzzle(getSizeOfPuzzle(puzzle)) : ui.levels[level];
const getName = ({ level, name, letterKind, pairsOf }) =>
  pairsOf
    ? `${name} – ${getBlindWords(letterKind).kinds[pairsOf]}`
    : (name ?? getLevelName(level));

const Page = ({ shown, page, index }) => {
  const { isList, isDense, letterKind, pages } = shown;
  const isListPage = Boolean(page.groups);
  const hasBoxes = isListPage || page.sections?.some(({ pairs }) => pairs);
  const Title = index === 0 ? "h1" : "p";
  return (
    <StyledPage
      data-is-roomy={isListPage && countCases(page) <= MAX_FOR_BIG}
      data-has-few={isListPage && countCases(page) <= MAX_FOR_HUGE}
      data-is-dense={isDense || (isList && !isListPage)}
    >
      <StyledPageHeader>
        <Title>{getTitle(shown)}</Title>
        <RealName>{getName(shown)}</RealName>
        {hasBoxes && <span data-on-paper>{sheet.tick}</span>}
        {page.stages && <span>{sheet.pages[page.id]}</span>}
        <span dir="ltr">
          {index + 1} / {pages.length}
        </span>
      </StyledPageHeader>
      {isListPage && <ListPage shown={shown} page={page} index={index} />}
      {page.stages && <StagePage shown={shown} page={page} index={index} />}
      {letterKind && <LetterPage shown={shown} page={page} index={index} />}
    </StyledPage>
  );
};

const SheetPicker = ({ sheets, shown, onChoose }) => (
  <TextField
    id="sheet"
    select
    size="small"
    label={sheet.choose}
    value={shown.id}
    onChange={(event) => onChoose(event.target.value)}
    slotProps={{
      select: { native: true },
      htmlInput: { sx: { minHeight: "2rem" } },
    }}
  >
    {sheets.map((one) => (
      <option key={one.id} value={one.id}>
        {getTitle(one)} ({getName(one)})
      </option>
    ))}
  </TextField>
);

// A browser takes the title of the page as the name of the PDF.
const useTitle = (title) => {
  useEffect(() => {
    const before = document.title;
    document.title = title;
    return () => {
      document.title = before;
    };
  }, [title]);
};

// What to print or to keep next to the cube. It opens with the sheet of the level where
// the learner is.
const SheetScreen = ({ puzzle, onBack }) => {
  const sheets = getSheetsOf(puzzle);
  const [sheetId, setSheetId] = useState(() => {
    // A class starts with the first one, wherever the coach is, or with that of the
    // session.
    const { isCoach, session } = getCoaching();
    const lesson = isCoach
      ? SESSIONS.find(({ id }) => id === session)?.rounds[0].show[0].lesson
      : STEPS.find(({ key }) => key === getProgress().lastStep)?.lesson;
    const isFor = ({ level, levels = [level] }) =>
      levels.includes(lesson?.level);
    return (sheets.find(isFor) ?? sheets[0]).id;
  });
  const shown = sheets.find(({ id }) => id === sheetId);
  // Several sheets for solving blindfolded have the same title.
  useTitle(
    shown.letterKind
      ? `${getTitle(shown)} (${getName(shown)})`
      : getTitle(shown)
  );
  return (
    <TipsProvider value={puzzle === PYRAMID}>
      <StyledSheetScreen>
        <Global styles={PAGE} />
        <TopBar title={sheet.open} onBack={onBack} />
        <StyledPrintRow aria-label={sheet.open}>
          {sheets.length > 1 && (
            <SheetPicker sheets={sheets} shown={shown} onChoose={setSheetId} />
          )}
          <Button
            variant="contained"
            startIcon={<PrintIcon />}
            sx={{ minHeight: 48 }}
            onClick={() => window.print()}
          >
            {sheet.print}
          </Button>
        </StyledPrintRow>
        <main data-theme="light">
          {shown.pages.map((page, index) => (
            <Page
              key={`${sheetId} ${page.id}`}
              shown={shown}
              page={page}
              index={index}
            />
          ))}
        </main>
      </StyledSheetScreen>
    </TipsProvider>
  );
};

export default SheetScreen;
