// The words of the third extra level, full F2L. They belong to en.js.
import {
  FULL_PAIRS,
  PAIR_PACKS,
  findLastInsert,
  readPairName,
} from "../../solvers/fullPairs.js";

const EDGE = {
  front: "in front",
  right: "on the right",
  back: "at the back",
  left: "on the left",
};

const WHITE = {
  front: "white faces you",
  right: "white faces right",
  up: "white is on top",
};

const SHORT_WHITE = {
  front: "white in front",
  right: "white on the right",
  up: "white on top",
};

const SIDE = { front: "in front", right: "on the right" };

const capitalise = (text) => text[0].toUpperCase() + text.slice(1);

// A short name for the lists, and a sentence that says how the case looks.
const DESCRIBE = {
  onTop: ({ white, edge, isSame }) => ({
    title: `${SHORT_WHITE[white]}, edge ${EDGE[edge]}, ${isSame ? "same colour" : "different"}`,
    hold: `The corner is above its place, and ${WHITE[white]}. The edge is ${EDGE[edge]}, and the two show ${isSame ? "the same colour" : "different colours"} on top.`,
  }),
  whiteUp: ({ edge, colour }) => ({
    title: `White on top, edge ${EDGE[edge]}, colour of the ${colour === "front" ? "front" : "right side"}`,
    hold: `The corner is above its place, and white is on top. The edge is ${EDGE[edge]}, and on top it has the colour of the side ${SIDE[colour]}.`,
  }),
  cornerIn: ({ white, edge }) => ({
    title: `Corner in${white === "below" ? "" : ` with ${SHORT_WHITE[white]}`}, edge ${EDGE[edge]}`,
    hold: `The corner is already in its place, ${white === "below" ? "and it is right" : `but ${WHITE[white]}`}. Turn the top until the edge matches the side ${SIDE[edge]}.`,
  }),
  edgeIn: ({ white, isFlipped }) => ({
    title: `Edge in${isFlipped ? " but flipped" : ""}, ${SHORT_WHITE[white]}`,
    hold: `The edge is already in its place${isFlipped ? ", but it is flipped" : ""}. The corner is above it, and ${WHITE[white]}.`,
  }),
  bothIn: ({ white, isFlipped }) =>
    white === "below"
      ? {
          title: "Both in, only the edge is flipped",
          hold: "Both pieces are in their place. The corner is right, but the edge is flipped.",
        }
      : {
          title: `Both in, ${SHORT_WHITE[white]}${isFlipped ? ", edge flipped" : ""}`,
          hold: `Both pieces are in their place, but ${WHITE[white]}. The edge is ${isFlipped ? "flipped" : "right"}.`,
        },
};

const describe = (name) => {
  const about = readPairName(name);
  const { title, hold } = DESCRIBE[about.kind](about);
  return { title: capitalise(title), hold };
};

export const pairCases = {
  joinedFront: { title: "Joined pair in front" },
  joinedRight: { title: "Joined pair on the right" },
  apartBack: describe("rightBackOther"),
  apartLeft: describe("frontLeftOther"),
  ...Object.fromEntries(
    Object.keys(FULL_PAIRS).map((name) => [name, describe(name)])
  ),
};

export const makePairExplanations = (nameColours) => ({
  fullPair: ({ name, piece, isTurned }) =>
    `Hold the final place of the ${nameColours(piece)} pair in front on the right. ${pairCases[name].hold} Do \`${FULL_PAIRS[name]}\`.${
      isTurned
        ? " Only the start is different here, as the top has to bring the pieces there first."
        : ""
    }`,
});

const FIRST_NOTES = {
  cornerIn: {
    R: "The right side takes the corner out.",
    F: "The front takes the corner out.",
  },
  edgeIn: {
    R: "The right side takes the edge out.",
    F: "The front takes the edge out.",
  },
  others: {
    R: "The right side opens and closes, and the pieces move.",
    F: "The front opens and closes, and the pieces move.",
  },
};

const LAST_NOTES = {
  joined: "Now the pair is joined, and it goes in.",
  apart: "Now it is a case from Level 2: they join and go in.",
};

const makeNotes = (name, parts) => {
  const notes = FIRST_NOTES[readPairName(name).kind] ?? FIRST_NOTES.others;
  return [
    notes[parts[0].match(/[RF]/)[0]],
    LAST_NOTES[findLastInsert(parts[1])],
  ];
};

const MIRRORED =
  "The mirror image of the last one: the right side and the front trade their moves, and the top turns the other way.";

const WHY = {
  rightLeftOther:
    "It is `R U R'` two times: with `U'` before the first one, and with `U` before the second one.",
  rightRightOther:
    "Nearly the same as with the edge on the left. Only the first part is `R U' R'` now.",
  rightFrontOther:
    "The front helps first, with `F' U2 F`. Then the right side puts both in.",
  frontBackSame:
    "`R U R'` makes a joined pair. `U2` brings it to the front, and `R U' R'` puts it in.",
  frontLeftSame:
    "The same idea. Only now it is `R U2 R'` that makes the joined pair.",
  frontFrontSame:
    "Here the edge is on the same side as white. The front takes the two apart, and then the right side puts them in.",
  upRightFront:
    "You know this one from Level 2. `R U2 R'` brings white to the side.",
  upLeftFront:
    "Nearly the same: now it is `R U' R'` that brings white to the side.",
  upBackFront: "After `R U2 R'`, the pair is joined.",
  upRightRight:
    "It begins like the yellow cross: `F` opens and `F'` closes. Between them is `U R U' R'`. After that, the pair is joined in front.",
  upFrontFront:
    "The mirror image of the last one is slow for most fingers. So here is one that only needs `R` and `U`.",
  belowCornerFront:
    "You know this one from the middle layer in Level 1. After the first four moves, the pair is joined.",
  frontCornerRight:
    "It is `R U' R'` two times, with `U` in between. The first one takes the corner out, and the second one puts the joined pair in.",
  rightCornerRight:
    "It is `R U R'` two times, with `U'` in between. You did this in Level 2, when a corner was stuck.",
  rightEdgeSolved:
    "It is `R U R'` two times. The first one takes the edge out, and the second one puts both in.",
  frontEdgeSolved:
    "The same moves as in the last one. Only the top always turns the other way, and `U2` stays `U2`.",
  rightEdgeFlipped:
    "The front takes the edge out, and the right side puts both in. So the edge comes back the right way round.",
  upEdgeFlipped:
    "Only six moves: the right side takes the edge out, and the front puts both in.",
  upEdgeSolved:
    "In Level 2 this took eleven moves. Here are only seven: `R2` four times, and the top turns in between.",
  rightBothSolved:
    "The Sune is inside. After `R U2` comes `R U R' U R U2 R'`, and its last `R'` and one more `R'` make the `R2`.",
  frontBothSolved:
    "This is the last one backwards. So now the Antisune is inside, and the first `R2` is one `R` and the start of it.",
  rightBothFlipped:
    "The algorithm of the yellow cross is inside: `F R U R' U' F'`. Only `R U` comes before it, and `R'` after it.",
  frontBothFlipped: "This is the last one backwards.",
  belowBothFlipped:
    "In Level 2 this took eleven moves, and here are nine. Learn them in three parts.",
};

const NOTES = {
  upRightRight: ["`F` opens, `F'` closes.", "The pair is joined, and goes in."],
  upFrontFront: [
    "The right side opens.",
    "The middle.",
    "The right side closes.",
  ],
  upEdgeFlipped: [
    "The right side takes the edge out.",
    "The front puts both in.",
  ],
  upEdgeSolved: [
    "The half turn takes both pieces to the back.",
    "The same again.",
    "`R2`, and now `U2` before the last one.",
  ],
  rightBothSolved: [
    "Both pieces come out.",
    "The Sune, without its end.",
    "The end, and `R'`.",
  ],
  frontBothSolved: [
    "`R`, and the start of the Antisune.",
    "The rest of it.",
    "And the end.",
  ],
  rightBothFlipped: [
    "Both pieces come up.",
    "The algorithm of the yellow cross.",
    "The pair is joined, and goes in.",
  ],
  frontBothFlipped: [
    "Both pieces come up.",
    "The algorithm of the yellow cross, backwards.",
    "The pair is joined, and goes in.",
  ],
  belowBothFlipped: [
    "The corner comes up.",
    "The edge comes up too, and the corner goes down.",
    "The pair joins at the back, and goes in.",
  ],
};

const teach = ([name, parts]) => [
  name,
  {
    title: pairCases[name].title,
    text: [
      pairCases[name].hold,
      `\`${FULL_PAIRS[name]}\``,
      WHY[name] ?? MIRRORED,
    ],
    notes: NOTES[name] ?? makeNotes(name, parts),
  },
];

const makePack = (id, { title, known, practice }) => ({
  title,
  steps: {
    ...Object.fromEntries(Object.entries(PAIR_PACKS[id]).map(teach)),
    practice: { title: "Practise", text: practice },
    mixed: {
      title: "Practise: random pairs",
      text: [
        `Any of the 41 cases can come, and you know ${known} of them now.${
          known < 41
            ? " For the others, bring the pair to a case that you know, as in Level 2."
            : " That is all of them!"
        }`,
      ],
    },
  },
});

export const pairLessons = {
  fullPairs: {
    title: "All the pairs",
    steps: {
      goal: {
        title: "See it, and do it",
        text: [
          "In Level 2 you learned to understand the pairs: you bring each one to a case that you know. That is the best way to begin. But there are only 41 cases for one pair, so many cubers learn an algorithm for each. They call it Full F2L.",
          "It hardly saves any moves. What you win is time: you see the case, and your hands know at once what to do.",
          "This level is an extra. Learn Level 3 first, as that saves more. And do not worry about the number: 38 of the 41 cases are pairs of mirror images, and you learn both together.",
        ],
      },
      look: {
        title: "Three things to look at",
        text: [
          "Hold the place of the pair in front on the right. If the corner is on top, turn the top until it is above that place.",
          "Now ask three things. Where is white? Where is the edge? And do the two show the same colour on top, or different ones?",
          "Here white faces right, the edge is on the left, and the colours are different. Each case has a name like this.",
        ],
      },
      fingers: {
        title: "Two ways to hold it",
        text: [
          "Many of the algorithms begin with `F'`. Is that slow for your fingers? Then turn the whole cube first, with `y'`. Now `R'` does what `F'` did, and `R` does what `F` did.",
          "So `F' U F` becomes `y' R' U R`, and the pair goes in at the back on the right. Take the way that you like more.",
        ],
        notes: [
          "The whole cube turns. The place is at the back on the right now.",
          "The same moves, but with the right side.",
        ],
      },
    },
  },

  pairsApart: makePack("pairsApart", {
    title: "Pairs 1: different colours on top",
    known: 10,
    practice: [
      "The corner and the edge show different colours on top. Then the last three moves are always `R U R'` or `F' U' F`.",
      "First bring the corner above its place. Then look where white is, and where the edge is.",
    ],
  }),

  pairsAlike: makePack("pairsAlike", {
    title: "Pairs 2: the same colour on top",
    known: 16,
    practice: [
      "The corner and the edge show the same colour on top. Is the edge on the side where white is? Then the first moves take them apart.",
      "In the other four cases, the first moves make a joined pair.",
    ],
  }),

  pairsWhiteUp: makePack("pairsWhiteUp", {
    title: "Pairs 3: white on top",
    known: 20,
    practice: [
      "White is on top. The first three moves bring it to the side, and then it is a case from Level 2.",
      "Compare the top of the edge with the centres in front and on the right.",
    ],
  }),

  pairsWhiteUpMore: makePack("pairsWhiteUpMore", {
    title: "Pairs 4: white on top, the others",
    known: 24,
    practice: [
      "The edge is at the back or on the left: the first moves make a joined pair.",
      "It is in front or on the right, and right next to the corner: those are the two hard ones.",
    ],
  }),

  pairsCornerIn: makePack("pairsCornerIn", {
    title: "Pairs 5: the corner is in",
    known: 30,
    practice: [
      "The corner is in its place, and only the edge is on top. First turn the top until the edge matches a side.",
      "All six have two parts: take the corner out, and put both in.",
    ],
  }),

  pairsEdgeIn: makePack("pairsEdgeIn", {
    title: "Pairs 6: the edge is in",
    known: 36,
    practice: [
      "The edge is in its place. Bring the corner above it, and look where white is.",
      "If the edge is flipped, two sides work: one takes it out, and the other one puts both in. If it is right, only the right side turns.",
    ],
  }),

  pairsBothIn: makePack("pairsBothIn", {
    title: "Pairs 7: both are in",
    known: 41,
    practice: [
      "Both pieces are in their place, but not right. Look at white first, and then at the edge.",
      "These are the longest ones. They do not come often, so learn them last.",
    ],
  }),

  fullPairsSolve: {
    title: "All the pairs in a solve",
    steps: {
      four: {
        title: "Practise: four pairs",
        text: [
          "The cross is done. Put in all four pairs, and start with the one that you see first.",
          "The help of the app takes the shortest way. That can also be one from Level 2, at another place.",
        ],
      },
      full: {
        title: "Practise: a whole solve",
        text: [
          "First the cross, then the pairs. The top is as in Level 2, and the last pieces are as in Level 3.",
          "Do not stop for a case that you have forgotten. Do it as in Level 2, and train it later on the Practise tab.",
        ],
      },
    },
  },
};
