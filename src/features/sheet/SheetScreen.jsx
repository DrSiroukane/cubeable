import { useEffect, useMemo, useState } from "react";
import { Global, css } from "@emotion/react";
import {
  Contrast as SymbolsIcon,
  Palette as HoldIcon,
  FormatColorReset as InkSaverIcon,
  Print as PrintIcon,
} from "@mui/icons-material";
import {
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  TextField,
} from "@mui/material";
import FlatFigure from "../../ui/FlatFigure";
import LessonText from "../../ui/LessonText";
import PuzzleIcon from "../../ui/PuzzleIcon";
import HoldPicker from "../../ui/HoldPicker";
import HoldProvider from "../../ui/HoldProvider";
import { ForceSignsProvider } from "../../ui/signs/Sign";
import TopBar from "../../ui/TopBar";
import { getBlindWords } from "../blind/blindWords";
import { getCoaching } from "../coach/coaching";
import { SESSIONS } from "../coach/sessions";
import RealName from "../../ui/RealName";
import { findFigure } from "../../lessons/caseFigure";
import { BLIND_PUZZLES, getSizeOfPuzzle, STEPS } from "../../lessons/lessons";
import { getProgress } from "../../lessons/progress";
import { getHash, showScreenOf } from "../../lessons/topics";
import { getLevelName } from "../../lessons/realNames";
import {
  app,
  lessons as lessonTexts,
  sheet,
  ui,
} from "../../localization/words";
import { TipsProvider } from "../../localization/useWriteMoves";
import { makeCube } from "../../logic/moves3x3";
import MinxPicture from "../../puzzles/megaminx/MinxPicture";
import { MEGAMINX } from "../../puzzles/megaminx/minxMoves";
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
import { isOther } from "../../puzzles/puzzles";
import CaseList from "./CaseList";
import CubePicture from "../../ui/CubePicture";
import LetterPage from "./LetterPage";
import MinxKey from "./MinxKey";
import { makeQrCode } from "./qrCode";
import Square1Key from "./Square1Key";
import {
  StyledBlankLine,
  StyledCallout,
  StyledCases,
  StyledEyebrow,
  StyledGoal,
  StyledHeaderBrand,
  StyledHeaderMeta,
  StyledHeaderRight,
  StyledInfoCard,
  StyledKey,
  StyledLegend,
  StyledLetters,
  StyledMainMoves,
  StyledMasteryPill,
  StyledPage,
  StyledPageBadge,
  StyledPageFooter,
  StyledPageHeader,
  StyledPrintOptions,
  StyledPrintRow,
  StyledQrBlock,
  StyledReferenceBox,
  StyledRimSwatch,
  StyledSheetScreen,
  StyledStageHeading,
  StyledTracker,
  StyledTriggerStrip,
} from "./Sheet.styles";
import { findKept } from "./sheetStages";
import {
  findOtherLetters,
  findSheetTriggers,
  getPuzzleUrl,
  getSheetsOf,
} from "./sheets";
import { getPlainTitle } from "../../localization/titles";

const PAGE = css`
  @page {
    margin: 7mm 9.5mm;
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

const STAGE_CALLOUT_KINDS = {
  corners: "stuck",
  yellowCross: "tip",
  twistCorners: "watchOut",
  miniTwist: "watchOut",
  bigFlip: "watchOut",
};

const TRIGGER_EXAMPLES = {
  rightHand: "R U R' U'",
  leftHand: "L' U' L U",
  hammer: "R' F R F'",
  lift: "R' D' R D",
};

const getPuzzleAccent = (puzzle) => {
  if (BLIND_PUZZLES.includes(puzzle)) return "blind";
  if (puzzle === PYRAMID) return "pyraminx";
  if (puzzle === SKEWB) return "skewb";
  if (puzzle === SQUARE1) return "square1";
  if (puzzle === MEGAMINX) return "megaminx";
  if (puzzle === 4 || puzzle === 5) return "big";
  return "cube";
};

const splitNumberedTitle = (title) => {
  const match = title.match(/^(\d+)\.\s+(.+)$/);
  return match ? { number: match[1], text: match[2] } : { text: title };
};

const Moves = ({ children }) => <LessonText>{`\`${children}\``}</LessonText>;

const MainMoves = ({ moves, name }) => (
  <StyledMainMoves>
    <Moves>{moves}</Moves>
    {name && <small>{ui.algorithms[name]}</small>}
  </StyledMainMoves>
);

const TriggerStrip = ({ triggers }) => {
  if (triggers.length === 0) return null;
  const getLabel = (id) =>
    id === "hammer" ? sheet.triggers.hammer : ui.algorithms[id];
  return (
    <StyledTriggerStrip>
      <strong>{sheet.triggers.label}</strong>
      {triggers.map((id) => (
        <span key={id}>
          <Moves>{TRIGGER_EXAMPLES[id]}</Moves>
          <span>{getLabel(id)}</span>
        </span>
      ))}
    </StyledTriggerStrip>
  );
};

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
  const { look } = sheetCase;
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
      {size === MEGAMINX && (
        <MinxPicture
          setup={setup}
          shown={shown}
          look={look}
          label={sheet.megaminx.picture}
        />
      )}
      {!figure && !isOther(size) && (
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
  const label = goal.isBelow ? sheet.goalBelow : sheet.goal;
  const tag = goal.isBelow ? sheet.goalBelowTag : sheet.goalTag;
  return (
    <StyledGoal>
      {size === PYRAMID ? (
        <PyramidPicture
          setup={goal.setup}
          shown={goal.shown}
          view={goal.isBelow ? "below" : "above"}
          label={label}
        />
      ) : size === SKEWB ? (
        <SkewbPicture setup={goal.setup} shown={goal.shown} label={label} />
      ) : size === SQUARE1 ? (
        <Square1Case sheetCase={goal} hasCut={false} label={label} />
      ) : size === MEGAMINX ? (
        <MinxPicture
          setup={goal.setup}
          shown={goal.shown}
          look={goal.look}
          label={label}
        />
      ) : (
        <CubePicture
          setup={goal.setup}
          shown={goal.shown}
          isLeft={goal.isLeft}
          size={size}
          label={label}
        />
      )}
      <figcaption>✓ {tag}</figcaption>
    </StyledGoal>
  );
};

const StageCallout = ({ stageId }) => {
  const kind = STAGE_CALLOUT_KINDS[stageId];
  const text = sheet.stageCallouts[stageId];
  if (!kind || !text) return null;
  return (
    <StyledCallout data-kind={kind}>
      <strong>{sheet.callouts[kind]}</strong>
      <LessonText>{text}</LessonText>
    </StyledCallout>
  );
};

const Stage = ({ stage, title }) => {
  const { cases, points } = sheet.stages[stage.id];
  const { number, text: cleanTitle } = splitNumberedTitle(title);
  // Moves with a name are long, so they are not below a small picture.
  const mainMoves = [stage, ...stage.cases.filter(({ name }) => name)].filter(
    ({ moves }) => moves
  );
  const showBigParityCard = stage.id === "bigRest" && stage.cases.length === 0;
  return (
    <section data-layout={stage.layout}>
      <Goal goal={stage.goal} size={stage.size} />
      <div>
        <StyledStageHeading aria-label={number ? title : undefined}>
          {number && (
            <span aria-hidden="true" dir="ltr">
              {number}
            </span>
          )}
          {cleanTitle}
        </StyledStageHeading>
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
        <StageCallout stageId={stage.id} />
      </div>
      {showBigParityCard ? (
        <StyledInfoCard>
          <h3>{sheet.cards.bigParityTitle}</h3>
          <ul>
            {sheet.cards.bigParityItems.map((item) => (
              <li key={item}>
                <LessonText>{item}</LessonText>
              </li>
            ))}
          </ul>
        </StyledInfoCard>
      ) : (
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
      )}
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
  [MEGAMINX]: MinxKey,
};

// The same in a few lines, for who has read them often.
const Letters = ({ shown }) => {
  const { letters, moves, otherLetters, pyramid, skewb, square1 } = sheet;
  const { megaminx } = sheet;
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
    [MEGAMINX]: {
      sides: Object.keys(megaminx.letters),
      letters: megaminx.letters,
      moves: megaminx.moves,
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

const Legend = ({ texts, showRimSwatch }) => (
  <StyledLegend>
    {texts.map((text) => (
      <p key={text}>
        <LessonText>{text}</LessonText>
      </p>
    ))}
    {showRimSwatch && (
      <StyledRimSwatch>{sheet.cards.sq1RimNote}</StyledRimSwatch>
    )}
  </StyledLegend>
);

const hasOpenSide = ({ stages }) =>
  stages.some(({ cases }) => cases.some(({ open }) => open));

const KeyOf = ({ puzzle, size }) => {
  const Own = KEYS[puzzle] ?? Key;
  return <Own size={size} />;
};

const StagePage = ({ shown, page, index, triggers }) => {
  const showVisualKey = index === 0 && !shown.isList && !shown.letters;
  const showLetterBar = index === 0 && shown.letters;
  return (
    <>
      {showVisualKey && (
        <StyledReferenceBox>
          <StyledEyebrow>{sheet.notationKey}</StyledEyebrow>
          <KeyOf puzzle={shown.puzzle} size={page.stages[0].size} />
          <TriggerStrip triggers={triggers} />
        </StyledReferenceBox>
      )}
      <Legend
        texts={[
          ...sheet.legends[page.id],
          ...(hasOpenSide(page) ? [sheet.openSide] : []),
        ]}
        showRimSwatch={page.id === "square1Colours"}
      />
      {showLetterBar && (
        <StyledReferenceBox>
          <StyledEyebrow>{sheet.notationKey}</StyledEyebrow>
          <Letters shown={shown} />
          <TriggerStrip triggers={triggers} />
        </StyledReferenceBox>
      )}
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
};

const getExtraCard = (sheetId, lessonId) => {
  if (sheetId === "pyraFast" && lessonId === "pyraEdges") {
    return {
      title: sheet.cards.pyraGuideTitle,
      items: sheet.cards.pyraGuideItems,
    };
  }
  if (sheetId === "lastPieces" && lessonId === "lastCorners") {
    return {
      title: sheet.cards.pllGuideTitle,
      items: sheet.cards.pllGuideItems,
    };
  }
  return null;
};

const ListPage = ({ shown, page, index, triggers }) => (
  <>
    {shown.pages.findIndex(({ groups }) => groups) === index && (
      <>
        <Legend texts={sheet.lists[shown.id]} />
        <StyledReferenceBox>
          <StyledEyebrow>{sheet.notationKey}</StyledEyebrow>
          <Letters shown={shown} />
          <TriggerStrip triggers={triggers} />
        </StyledReferenceBox>
      </>
    )}
    {page.groups.map((group) => (
      <CaseList
        key={group.lessonId}
        group={group}
        extraCard={getExtraCard(shown.id, group.lessonId)}
      />
    ))}
  </>
);

const SolveTracker = ({ shown, nextSheet }) => {
  const allStages = shown.pages.flatMap(({ stages = [] }) => stages);
  if (allStages.length === 0 || shown.isList || shown.isDense) return null;
  return (
    <StyledTracker data-on-paper>
      <header>
        <h3>{sheet.tracker.title}</h3>
        {nextSheet && (
          <small>
            {sheet.tracker.nextPrefix} <b>{getTitle(nextSheet)}</b>
          </small>
        )}
      </header>
      <ul>
        {allStages.map((stage) => (
          <li key={stage.id}>{lessonTexts[stage.id].title}</li>
        ))}
      </ul>
      <footer>
        <span>
          {sheet.tracker.firstSolve}
          <StyledBlankLine />
        </span>
        <span>
          {sheet.tracker.bestTime}
          <StyledBlankLine />
        </span>
      </footer>
    </StyledTracker>
  );
};

const PageFooter = ({ shown, showQr }) => {
  const url = getPuzzleUrl(shown.puzzle);
  const qr = useMemo(() => (showQr ? makeQrCode(url) : null), [showQr, url]);
  return (
    <StyledPageFooter>
      <div>
        <strong>{app.name}</strong>
        <span>{getTitle(shown)}</span>
        <span dir="ltr">{url.replace(/^https?:\/\//, "")}</span>
      </div>
      {qr && (
        <StyledQrBlock>
          <span>{sheet.footer.scan}</span>
          <svg
            viewBox={`0 0 ${qr.size} ${qr.size}`}
            shapeRendering="crispEdges"
            aria-hidden="true"
          >
            <path d={qr.path} fill="#141e2e" />
          </svg>
        </StyledQrBlock>
      )}
    </StyledPageFooter>
  );
};

// With few cases, all of them are bigger, and with very few even more.
const MAX_FOR_BIG = 14;
const MAX_FOR_HUGE = 6;

const countCases = ({ groups }) => groups.flatMap(({ cases }) => cases).length;

const countTotalCases = ({ pages }) =>
  pages.flatMap(({ groups = [] }) => groups).flatMap(({ cases }) => cases)
    .length;

// The sheets for solving blindfolded have the words of several levels.
const getTitle = ({ puzzle, level, letterKind }) =>
  letterKind ? app.blindPuzzle(getSizeOfPuzzle(puzzle)) : ui.levels[level];
const getName = ({ id, level, name, letterKind, pairsOf }) =>
  pairsOf
    ? `${name} – ${getBlindWords(letterKind).kinds[pairsOf]}`
    : (sheet.blind.names[id] ?? name ?? getLevelName(level));

const Page = ({ shown, page, index, triggers, inkSaver, nextSheet }) => {
  const { isList, isDense, isRoomy, letterKind, pages } = shown;
  const isListPage = Boolean(page.groups);
  const hasBoxes = isListPage || page.sections?.some(({ pairs }) => pairs);
  const isLastPage = index === pages.length - 1;
  const totalCases = isListPage ? countTotalCases(shown) : 0;
  const Title = index === 0 ? "h1" : "p";
  return (
    <StyledPage
      data-accent={getPuzzleAccent(shown.puzzle)}
      data-ink-saver={inkSaver || undefined}
      data-is-roomy={isListPage && (isRoomy || countCases(page) <= MAX_FOR_BIG)}
      data-has-few={isListPage && countCases(page) <= MAX_FOR_HUGE}
      data-is-dense={isDense || (isList && !isListPage)}
    >
      <StyledPageHeader>
        <StyledHeaderBrand>
          <span>
            <PuzzleIcon puzzle={shown.puzzle} />
          </span>
          <div>
            <Title>{getTitle(shown)}</Title>
            <StyledHeaderMeta>
              <RealName>
                {/* Some are in the language of the page. */}
                <bdi>{getName(shown)}</bdi>
              </RealName>
              {sheet.blind.credits[shown.id] && (
                <span>{sheet.blind.credits[shown.id]}</span>
              )}
              {page.stages && <span>{sheet.pages[page.id]}</span>}
              {hasBoxes && <span data-on-paper>{sheet.tick}</span>}
            </StyledHeaderMeta>
          </div>
        </StyledHeaderBrand>
        <StyledHeaderRight>
          {totalCases > 0 &&
            index === pages.findIndex(({ groups }) => groups) && (
              <StyledMasteryPill data-on-paper>
                {sheet.tracker.mastered(totalCases)}
              </StyledMasteryPill>
            )}
          <StyledPageBadge dir="ltr">
            {index + 1} / {pages.length}
          </StyledPageBadge>
        </StyledHeaderRight>
      </StyledPageHeader>
      {isListPage && (
        <ListPage shown={shown} page={page} index={index} triggers={triggers} />
      )}
      {page.stages && (
        <StagePage
          shown={shown}
          page={page}
          index={index}
          triggers={triggers}
        />
      )}
      {letterKind && <LetterPage shown={shown} page={page} index={index} />}
      {isLastPage && <SolveTracker shown={shown} nextSheet={nextSheet} />}
      <PageFooter shown={shown} showQr={isLastPage} />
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

// The sheets for solving blindfolded can have the colours of the learner.
const HoldChip = () => {
  const [isOpen, setIsOpen] = useState(false);
  const words = ui.blind;
  return (
    <>
      <Chip
        icon={<HoldIcon />}
        label={words.hold.open}
        variant="outlined"
        aria-haspopup="dialog"
        onClick={() => setIsOpen(true)}
      />
      <Dialog
        open={isOpen}
        fullWidth
        maxWidth="xs"
        aria-label={words.hold.title}
        onClose={() => setIsOpen(false)}
      >
        <DialogContent>
          <HoldPicker />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setIsOpen(false)}>{words.close}</Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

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
  const [bwSymbols, setBwSymbols] = useState(false);
  const [inkSaver, setInkSaver] = useState(false);
  const [sheetId, setSheetId] = useState(() => {
    // A class starts with the first one, wherever the coach is, or with that of the
    // session.
    const { isCoach, session } = getCoaching();
    const lesson = isCoach
      ? SESSIONS.find(({ id }) => id === session)?.rounds[0].show[0].lesson
      : STEPS.find(({ key }) => key === getProgress().lastStep)?.lesson;
    // Or of a link, such as /3x3/#sheet/lastLayer.
    const linked = sheets.find(({ id }) => getHash().endsWith(`/${id}`));
    if (linked) return linked.id;
    const isFor = ({ level, levels = [level] }) =>
      levels.includes(lesson?.level);
    return (sheets.find(isFor) ?? sheets[0]).id;
  });
  useEffect(
    () => showScreenOf(puzzle, `sheet${puzzle}`, sheetId),
    [puzzle, sheetId]
  );
  const sheetIndex = sheets.findIndex(({ id }) => id === sheetId);
  const shown = sheets[sheetIndex];
  const nextSheet = sheets[sheetIndex + 1];
  const triggers = useMemo(() => findSheetTriggers(shown), [shown]);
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
          <StyledPrintOptions>
            <Chip
              icon={<SymbolsIcon />}
              label={sheet.options.bwSymbols}
              variant={bwSymbols ? "filled" : "outlined"}
              color={bwSymbols ? "primary" : "default"}
              onClick={() => setBwSymbols((was) => !was)}
              aria-pressed={bwSymbols}
            />
            <Chip
              icon={<InkSaverIcon />}
              label={sheet.options.inkSaver}
              variant={inkSaver ? "filled" : "outlined"}
              color={inkSaver ? "primary" : "default"}
              onClick={() => setInkSaver((was) => !was)}
              aria-pressed={inkSaver}
            />
            {shown.letterKind && <HoldChip />}
          </StyledPrintOptions>
          <Button
            variant="contained"
            startIcon={<PrintIcon />}
            sx={{ minHeight: 48 }}
            onClick={() => window.print()}
          >
            {sheet.print}
          </Button>
        </StyledPrintRow>
        <HoldProvider isBlind={Boolean(shown.letterKind)}>
          <ForceSignsProvider value={bwSymbols}>
            <main
              data-theme="light"
              data-signs={bwSymbols ? "true" : undefined}
            >
              {shown.pages.map((page, index) => (
                <Page
                  key={`${sheetId} ${page.id}`}
                  shown={shown}
                  page={page}
                  index={index}
                  triggers={triggers}
                  inkSaver={inkSaver}
                  nextSheet={nextSheet}
                />
              ))}
            </main>
          </ForceSignsProvider>
        </HoldProvider>
      </StyledSheetScreen>
    </TipsProvider>
  );
};

export default SheetScreen;
