// The stages for a Megaminx, as on the sheet of the 3x3: the beginner method, and what comes
// before the cases of the faster one.
import { MEGAMINX, invertAlgorithm } from "../../puzzles/megaminx/minxMoves.js";
import {
  FAST_MEGAMINX_STAGES,
  MEGAMINX_STAGES,
  MOVE_TOP_CORNERS,
  MOVE_TOP_EDGES,
  PUT_CORNER,
  PUT_EDGE,
  SIDE_CORNER,
  SIDE_EDGE,
  TOP_STAR,
  TWIST_CORNER,
  UPPER_CORNER,
  UPPER_EDGE,
} from "../../puzzles/megaminx/minxStages.js";
import { makeStages } from "./sheetStages.js";

const makeCases = (algorithms) =>
  Object.fromEntries(
    Object.entries(algorithms).map(([id, moves]) => [
      id,
      { setup: invertAlgorithm(moves), moves },
    ])
  );

const twist = (times) => Array(times).fill(TWIST_CORNER).join(" ");

// Two corners are twisted, so that everything below them is right. The one in front on the
// right needs the moves so many times.
const makeTwisted = (times, timesAfter) => ({
  setup: invertAlgorithm(`${twist(times)} U' ${twist(timesAfter)} U`),
  times,
});

// look: how the pictures of the cases show it, and the one of the goal if that is another.
// The names are those of MinxPicture.jsx.
const STAGES = {
  minxStar: {
    look: "side",
    goalLook: "below",
    cases: makeCases({ turn: "DR2'", flipped: "F' R' DR2" }),
  },
  minxCorners: {
    look: "front",
    goalLook: "below",
    cases: makeCases(PUT_CORNER),
  },
  minxEdges: { look: "front", cases: makeCases(PUT_EDGE) },
  minxSides: {
    look: "side",
    cases: {
      ...makeCases(SIDE_CORNER),
      edgeFront: makeCases(SIDE_EDGE).front,
      edgeTop: makeCases(SIDE_EDGE).top,
    },
  },
  minxUpper: {
    look: "above",
    goalLook: "side",
    cases: makeCases(UPPER_CORNER),
  },
  minxRing: { look: "above", goalLook: "side", cases: makeCases(UPPER_EDGE) },
  minxTopStar: { look: "top", cases: makeCases(TOP_STAR) },
  minxTopEdges: {
    look: "top",
    moves: MOVE_TOP_EDGES,
    cases: { two: { setup: invertAlgorithm(MOVE_TOP_EDGES) } },
  },
  minxTopCorners: {
    look: "top",
    moves: MOVE_TOP_CORNERS,
    cases: { two: { setup: invertAlgorithm(MOVE_TOP_CORNERS) } },
  },
  minxTwist: {
    look: "top",
    moves: TWIST_CORNER,
    cases: { right: makeTwisted(2, 4), front: makeTwisted(4, 2) },
  },
};

const getShown = (id) =>
  FAST_MEGAMINX_STAGES.find((stage) => stage.id === id).shown;

const FAST = {
  // The pairs of three stages, one after the other.
  minxPairs: {
    layout: "wide",
    look: "front",
    goalLook: "side",
    goalShown: getShown("minxUpperPairs"),
    cases: {
      ...makeCases({ right: "DR F' DR'", left: "DL' F DL" }),
      ...Object.fromEntries(
        Object.entries(
          makeCases({
            sideRight: "F' R U' R' F",
            sideFront: "F2' U F2",
            upperRight: "R U' R'",
            upperFront: "F' U F",
          })
        ).map(([id, one]) => [
          id,
          id.startsWith("side")
            ? { ...one, look: "side", shown: getShown("minxSidePairs") }
            : { ...one, look: "above", shown: getShown("minxUpperPairs") },
        ])
      ),
    },
  },
  minxTopStar: STAGES.minxTopStar,
};

// Of the last layer, only the top and the strips around it can be seen.
const makeSheetStages = (stages, ALL_STAGES) =>
  makeStages(
    Object.fromEntries(
      Object.entries(stages).map(
        ([id, { look, goalLook, goalShown, cases, ...stage }]) => {
          const { shown } = ALL_STAGES.find((one) => one.id === id);
          return [
            id,
            {
              ...stage,
              goal: {
                setup: "",
                shown: goalShown ?? shown,
                look: goalLook ?? look,
                isBelow: goalLook === "below",
              },
              cases: Object.fromEntries(
                Object.entries(cases).map(([caseId, one]) => [
                  caseId,
                  { shown, look, ...one },
                ])
              ),
            },
          ];
        }
      )
    ),
    MEGAMINX
  );

export const MINX_SHEET_STAGES = makeSheetStages(STAGES, MEGAMINX_STAGES);
export const FAST_MINX_SHEET_STAGES = makeSheetStages(
  FAST,
  FAST_MEGAMINX_STAGES
);
