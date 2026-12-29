// Ready-made sessions for a coach. Each one has some rounds: the coach shows a few steps
// of the lessons, everybody tries on a real cube, and the coach looks at the cubes. The
// words are in enCoach.js and the files beside it.
import { STEPS } from "../../lessons/lessons.js";
import { MEGAMINX } from "../../puzzles/megaminx/minxMoves.js";
import { PYRAMID } from "../../puzzles/pyramid/pyramidMoves.js";
import { SKEWB } from "../../puzzles/skewb/skewbMoves.js";
import { SQUARE1 } from "../../puzzles/square1/square1Moves.js";

// show: the steps, as lesson/step. goal: the step whose cube stays on the screen while
// everybody tries. The minutes come from experience with lessons in general. They are
// only a start, and the clock on the screen can be changed. isFaster: for people who can
// already solve the puzzle. Their tasks start with a solved one, so everybody has the
// right case at once. isApart: needs more than the sessions before it teach, so the last
// one of them does not lead to it.
const makeRound = (show, goal, showMinutes, tryMinutes) => ({
  show: show.map((key) => STEPS.find((step) => step.key === key)),
  goal: STEPS.find((step) => step.key === goal),
  showMinutes,
  tryMinutes,
});

const inLesson = (lesson, ...steps) => steps.map((id) => `${lesson}/${id}`);

const MEET = ["faces", "turns", "pieces", "centres", "edges", "corners"];

export const SESSIONS = [
  {
    id: "meet",
    puzzle: 3,
    rounds: [
      makeRound(inLesson("meet", ...MEET, "quiz"), "meet/faces", 10, 5),
      makeRound(
        inLesson("moves", "letters", "sides", "amounts"),
        "meet/faces",
        10,
        10
      ),
    ],
  },
  {
    id: "cross",
    puzzle: 3,
    rounds: [
      makeRound(
        inLesson("cross", "goal", "daisy", "lift", "room", "twice", "flip"),
        "cross/daisy",
        10,
        15
      ),
      makeRound(inLesson("cross", "lower", "quiz"), "cross/goal", 5, 15),
    ],
  },
  {
    id: "corners",
    puzzle: 3,
    rounds: [
      makeRound(
        inLesson("corners", "goal", "find", "once", "threeTimes", "fiveTimes"),
        "corners/goal",
        10,
        15
      ),
      makeRound(inLesson("corners", "stuck"), "corners/goal", 5, 15),
    ],
  },
  {
    id: "middle",
    puzzle: 3,
    rounds: [
      makeRound(
        inLesson("middle", "goal", "find", "right", "left"),
        "middle/goal",
        10,
        15
      ),
      makeRound(inLesson("middle", "stuck"), "middle/goal", 5, 15),
    ],
  },
  {
    id: "yellow",
    puzzle: 3,
    rounds: [
      makeRound(
        inLesson("yellowCross", "goal", "line", "angle", "dot"),
        "yellowCross/goal",
        10,
        10
      ),
      makeRound(
        inLesson("yellowEdges", "goal", "neighbours", "opposite"),
        "yellowEdges/goal",
        5,
        10
      ),
    ],
  },
  {
    id: "last",
    puzzle: 3,
    rounds: [
      makeRound(
        inLesson("placeCorners", "goal", "cycle", "twice"),
        "placeCorners/goal",
        5,
        10
      ),
      makeRound(
        inLesson("twistCorners", "goal", "warning", "two", "three"),
        "meet/faces",
        10,
        15
      ),
    ],
  },
  {
    id: "whole",
    puzzle: 3,
    rounds: [makeRound(["solve/full"], "meet/faces", 10, 30)],
  },
  {
    id: "fullPairs",
    puzzle: 3,
    isFaster: true,
    isApart: true,
    rounds: [
      makeRound(
        [
          "fullPairs/look",
          ...inLesson("pairsApart", "rightLeftOther", "frontBackOther"),
          ...inLesson("pairsAlike", "frontBackSame", "rightLeftSame"),
        ],
        "pairs/goal",
        10,
        15
      ),
      makeRound(
        [
          ...inLesson("pairsCornerIn", "frontCornerRight", "rightCornerFront"),
          ...inLesson("pairsEdgeIn", "rightEdgeSolved", "upEdgeFlipped"),
        ],
        "pairs/goal",
        10,
        15
      ),
    ],
  },
  {
    id: "oneHand",
    puzzle: 3,
    isFaster: true,
    isApart: true,
    rounds: [
      makeRound(
        inLesson("oneHand", "hold", "right", "push", "double", "warmUp"),
        "meet/faces",
        10,
        10
      ),
      makeRound(
        inLesson("handPairs", "goal", "front", "back"),
        "pairs/goal",
        10,
        20
      ),
    ],
  },
  {
    id: "miniLayer",
    puzzle: 2,
    rounds: [
      makeRound(
        [
          ...inLesson("miniMeet", "onlyCorners", "halves"),
          ...inLesson("miniLayer", "goal", "neighbour", "once"),
          ...inLesson("miniLayer", "threeTimes", "fiveTimes"),
        ],
        "miniLayer/goal",
        10,
        20
      ),
    ],
  },
  {
    id: "miniPlaces",
    puzzle: 2,
    rounds: [
      makeRound(
        inLesson("miniPlaces", "goal", "one", "none"),
        "miniPlaces/goal",
        10,
        15
      ),
    ],
  },
  {
    id: "miniTwist",
    puzzle: 2,
    rounds: [
      makeRound(
        inLesson("miniTwist", "goal", "warning", "two"),
        "miniMeet/onlyCorners",
        10,
        15
      ),
      makeRound(["miniSolve/full"], "miniMeet/onlyCorners", 5, 20),
    ],
  },
  {
    id: "pyraMeet",
    puzzle: PYRAMID,
    rounds: [
      makeRound(
        inLesson(
          "pyraMeet",
          ...["shape", "tips", "centres", "edges", "hold", "quiz"]
        ),
        "pyraMeet/hold",
        10,
        5
      ),
      makeRound(
        [
          ...inLesson("pyraMoves", "letters", "three", "small"),
          ...inLesson("pyraTips", "goal", "tips", "centres"),
        ],
        "pyraTips/goal",
        10,
        15
      ),
    ],
  },
  {
    id: "pyraBottom",
    puzzle: PYRAMID,
    rounds: [
      makeRound(
        inLesson("pyraBottom", "goal", "find", "fromLeft", "fromRight"),
        "pyraBottom/goal",
        10,
        15
      ),
      makeRound(
        ["pyraMoves/whole", ...inLesson("pyraBottom", "turnFirst", "stuck")],
        "pyraBottom/goal",
        5,
        15
      ),
    ],
  },
  {
    id: "pyraLast",
    puzzle: PYRAMID,
    rounds: [
      makeRound(
        inLesson("pyraPlaces", "goal", "match", "once", "twice"),
        // All in their places, but two are still flipped.
        "pyraFlip/goal",
        10,
        10
      ),
      makeRound(
        inLesson("pyraFlip", "goal", "moves", "holding"),
        "pyraMeet/hold",
        10,
        15
      ),
    ],
  },
  {
    id: "pyraWhole",
    puzzle: PYRAMID,
    rounds: [makeRound(["pyraSolve/full"], "pyraMeet/hold", 10, 25)],
  },
  {
    id: "pyraFast",
    puzzle: PYRAMID,
    isFaster: true,
    rounds: [
      makeRound(
        [
          ...inLesson(
            "pyraRound",
            "idea",
            "look",
            "roundRight",
            "roundLeft",
            "turnFirst"
          ),
        ],
        "pyraMeet/hold",
        10,
        10
      ),
      makeRound(
        [
          ...inLesson("pyraMixed", "own", "mixedRight", "mixedLeft", "holding"),
          ...inLesson("pyraEdges", "flip", "decide"),
        ],
        "pyraMeet/hold",
        10,
        20
      ),
    ],
  },
  {
    id: "pyraFaster",
    puzzle: PYRAMID,
    isFaster: true,
    rounds: [
      makeRound(
        ["pyraEdges/mixed", "pyraSolveFaster/start"],
        "pyraTips/goal",
        10,
        10
      ),
      makeRound(["pyraSolveFaster/full"], "pyraMeet/hold", 5, 25),
    ],
  },
  {
    id: "skewbMeet",
    puzzle: SKEWB,
    rounds: [
      makeRound(
        [
          ...inLesson("skewbMeet", "shape", "corners", "centres", "hold"),
          "skewbMeet/quiz",
        ],
        "skewbMeet/hold",
        10,
        5
      ),
      makeRound(
        [
          ...inLesson("skewbMoves", "letters", "three"),
          ...inLesson("skewbStart", "goal", "fromLeft", "fromRight"),
        ],
        "skewbStart/goal",
        10,
        15
      ),
    ],
  },
  {
    id: "skewbLayer",
    puzzle: SKEWB,
    rounds: [
      makeRound(
        inLesson("skewbLayer", "goal", "find", "front", "right"),
        "skewbLayer/goal",
        10,
        15
      ),
      makeRound(
        inLesson("skewbLayer", "away", "rule", "stuck"),
        "skewbLayer/goal",
        10,
        15
      ),
    ],
  },
  {
    id: "skewbLast",
    puzzle: SKEWB,
    rounds: [
      makeRound(
        [
          "skewbMoves/whole",
          ...inLesson("skewbCorners", "goal", "look", "turn", "twice"),
        ],
        "skewbCorners/goal",
        10,
        15
      ),
      makeRound(
        [
          ...inLesson("skewbTop", "goal", "move"),
          ...inLesson("skewbSides", "goal", "look", "once", "holding", "none"),
        ],
        "skewbMeet/hold",
        15,
        20
      ),
    ],
  },
  {
    id: "skewbWhole",
    puzzle: SKEWB,
    rounds: [makeRound(["skewbSolve/full"], "skewbMeet/hold", 10, 25)],
  },
  {
    id: "skewbFastCorners",
    puzzle: SKEWB,
    isFaster: true,
    rounds: [
      makeRound(
        [...inLesson("skewbTwist", "idea", "four", "holding")],
        "skewbMeet/hold",
        10,
        10
      ),
      makeRound(
        ["skewbTwist/two", "skewbTwist/mixed"],
        "skewbMeet/hold",
        5,
        15
      ),
    ],
  },
  {
    id: "skewbFastCentres",
    puzzle: SKEWB,
    isFaster: true,
    rounds: [
      makeRound(
        [
          ...inLesson(
            "skewbRow",
            "idea",
            "overTop",
            "aroundRight",
            "aroundLeft"
          ),
        ],
        "skewbMeet/hold",
        10,
        15
      ),
      makeRound(
        [
          ...inLesson(
            "skewbFive",
            "one",
            "swapFront",
            "swapRight",
            "others",
            "decide"
          ),
        ],
        "skewbMeet/hold",
        15,
        15
      ),
    ],
  },
  {
    id: "skewbFaster",
    puzzle: SKEWB,
    isFaster: true,
    rounds: [
      makeRound(
        ["skewbFive/mixed", "skewbSolveFaster/start"],
        "skewbStart/goal",
        10,
        10
      ),
      makeRound(["skewbSolveFaster/full"], "skewbMeet/hold", 5, 30),
    ],
  },
  {
    id: "square1Meet",
    puzzle: SQUARE1,
    rounds: [
      makeRound(
        inLesson(
          "sq1Meet",
          ...["shape", "corners", "edges", "middle", "hold", "picture", "quiz"]
        ),
        "sq1Meet/hold",
        10,
        5
      ),
      makeRound(
        inLesson(
          "sq1Moves",
          ...["slash", "top", "bottom", "sizes", "both", "blocked"]
        ),
        "sq1Meet/picture",
        10,
        15
      ),
    ],
  },
  {
    id: "square1Shape",
    puzzle: SQUARE1,
    rounds: [
      makeRound(
        inLesson("sq1Star", "goal", "three", "below", "last", "longer"),
        "sq1Star/goal",
        10,
        15
      ),
      makeRound(
        inLesson(
          "sq1Shape",
          ...["goal", "count", "two", "four", "none", "one", "three"]
        ),
        "sq1Shape/goal",
        10,
        20
      ),
    ],
  },
  {
    id: "square1White",
    puzzle: SQUARE1,
    rounds: [
      makeRound(
        inLesson(
          "sq1Corners",
          ...["goal", "small", "two", "one", "across", "four"]
        ),
        "sq1Corners/goal",
        10,
        15
      ),
      makeRound(
        inLesson("sq1Edges", "goal", "two", "one"),
        "sq1Edges/goal",
        5,
        15
      ),
    ],
  },
  {
    id: "square1Last",
    puzzle: SQUARE1,
    rounds: [
      makeRound(
        inLesson("sq1Places", "goal", "look", "top", "bottom", "none"),
        "sq1Places/goal",
        10,
        10
      ),
      makeRound(
        [
          ...inLesson("sq1Sides", "goal", "look", "swap", "again", "last"),
          ...["sq1Sides/match", "sq1Middle/goal", "sq1Middle/fix"],
        ],
        "sq1Meet/picture",
        15,
        20
      ),
    ],
  },
  {
    id: "square1Whole",
    puzzle: SQUARE1,
    rounds: [makeRound(["sq1Solve/full"], "sq1Meet/picture", 10, 35)],
  },
  {
    id: "square1FastCorners",
    puzzle: SQUARE1,
    isFaster: true,
    rounds: [
      makeRound(
        [...inLesson("sq1Colours", "goal", "neighbours", "others")],
        "sq1Meet/picture",
        10,
        10
      ),
      makeRound(
        [
          ...inLesson(
            "sq1BothCorners",
            "goal",
            "count",
            "pairs",
            "none",
            "noneOnTop",
            "noneBelow",
            "rest"
          ),
        ],
        "sq1Meet/picture",
        15,
        20
      ),
    ],
  },
  {
    id: "square1FastEdges",
    puzzle: SQUARE1,
    isFaster: true,
    rounds: [
      makeRound(
        [
          ...inLesson(
            "sq1BothEdges",
            "goal",
            "count",
            "swap",
            "opposite",
            "three"
          ),
        ],
        "sq1Meet/picture",
        10,
        15
      ),
      makeRound(
        [...inLesson("sq1BothEdges", "others", "last")],
        "sq1Meet/picture",
        10,
        15
      ),
    ],
  },
  {
    id: "square1Faster",
    puzzle: SQUARE1,
    isFaster: true,
    rounds: [
      makeRound(
        ["sq1BothEdges/mixed", "sq1SolveFaster/start"],
        "sq1Star/goal",
        10,
        10
      ),
      makeRound(["sq1SolveFaster/full"], "sq1Meet/picture", 5, 35),
    ],
  },
  {
    id: "minxMeet",
    puzzle: MEGAMINX,
    rounds: [
      makeRound(
        inLesson("minxMeet", "shape", "edges", "corners", "centres", "quiz"),
        "minxMeet/hold",
        10,
        5
      ),
      makeRound(
        [
          ...inLesson("minxMoves", "letters", "lower", "five", "double"),
          ...inLesson("minxStar", "goal", "turn", "flipped", "far"),
        ],
        "minxStar/goal",
        15,
        20
      ),
    ],
  },
  {
    id: "minxLower",
    puzzle: MEGAMINX,
    rounds: [
      makeRound(
        inLesson("minxCorners", "goal", "find", "right", "left", "front"),
        "minxCorners/goal",
        10,
        15
      ),
      makeRound(
        inLesson("minxEdges", "goal", "find", "right", "left", "stuck"),
        "minxEdges/goal",
        10,
        20
      ),
    ],
  },
  {
    id: "minxSides",
    puzzle: MEGAMINX,
    rounds: [
      makeRound(
        inLesson("minxSides", "goal", "first", "corner", "cornerFront"),
        "minxSides/goal",
        10,
        20
      ),
      makeRound(
        inLesson("minxSides", "edge", "edgeTop", "around"),
        "minxSides/goal",
        10,
        20
      ),
    ],
  },
  {
    id: "minxUpper",
    puzzle: MEGAMINX,
    rounds: [
      makeRound(
        inLesson("minxUpper", "goal", "right", "front", "top"),
        "minxUpper/goal",
        10,
        15
      ),
      makeRound(
        inLesson("minxRing", "goal", "front", "top"),
        "minxRing/goal",
        10,
        20
      ),
    ],
  },
  {
    id: "minxLast",
    puzzle: MEGAMINX,
    rounds: [
      makeRound(
        [
          ...inLesson("minxTopStar", "goal", "apart", "beside", "four"),
          ...inLesson("minxTopEdges", "goal", "look", "once", "twice"),
        ],
        "minxTopEdges/goal",
        15,
        15
      ),
      makeRound(
        [
          ...inLesson("minxTopCorners", "goal", "look", "once", "again"),
          ...inLesson("minxTwist", "goal", "four", "more", "next"),
        ],
        "minxTwist/goal",
        15,
        15
      ),
    ],
  },
  {
    id: "minxWhole",
    puzzle: MEGAMINX,
    rounds: [makeRound(["minxSolve/full"], "minxMeet/hold", 5, 50)],
  },
  {
    id: "minxFastPairs",
    puzzle: MEGAMINX,
    isFaster: true,
    rounds: [
      makeRound(
        inLesson("minxPairs", "goal", "ready", "readyLeft", "join"),
        "minxCorners/goal",
        10,
        15
      ),
      makeRound(
        inLesson("minxPairs", "sides", "upper"),
        "minxRing/goal",
        5,
        25
      ),
    ],
  },
  {
    id: "minxFastFace",
    puzzle: MEGAMINX,
    isFaster: true,
    rounds: [
      makeRound(
        inLesson("minxFace", "idea", "three1", "three2", "three3"),
        "minxMeet/hold",
        10,
        10
      ),
      makeRound(
        inLesson("minxFace", "three4", "two1", "mixed"),
        "minxMeet/hold",
        10,
        15
      ),
    ],
  },
  {
    id: "minxFastLast",
    puzzle: MEGAMINX,
    isFaster: true,
    rounds: [
      makeRound(
        inLesson("minxLastCorners", "goal", "short", "long"),
        "minxMeet/hold",
        10,
        10
      ),
      makeRound(
        inLesson("minxLastEdges", "goal", "one", "two", "twice"),
        "minxMeet/hold",
        10,
        15
      ),
    ],
  },
];

export const SESSION_PUZZLES = [...new Set(SESSIONS.map((s) => s.puzzle))];

export const countMinutes = ({ rounds }) =>
  rounds.reduce((sum, round) => sum + round.showMinutes + round.tryMinutes, 0);

// Everything that comes on the screen, one after the other. The last one of a round has
// its number, and there everybody tries.
export const makeSlides = ({ rounds }) =>
  rounds.flatMap(({ show, goal }, round) => [
    ...show.map((step) => ({ step, inRound: round })),
    { step: goal, inRound: round, round },
  ]);
