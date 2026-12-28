// The English words about a Megaminx outside of its lessons: the keys, the timer, the cheat
// sheets and the sessions for a class. They belong to en.js, enSheet.js and enCoach.js.
export const minxKeys = {
  U: "Top side",
  R: "Right side",
  F: "Front side",
  L: "Left side",
  DR: "Lower side on the right",
  DL: "Lower side on the left",
  BR: "Side at the back on the right",
  BL: "Side at the back on the left",
  DBR: "Lower side at the back on the right",
  DBL: "Lower side at the back on the left",
  B: "Lower side at the back",
  D: "Bottom side",
  x: "Whole Megaminx, like R",
  y: "Whole Megaminx, like U",
  z: "Whole Megaminx, like F",
};

export const minxTimer = {
  howToHold:
    "Hold your Megaminx with white on top and dark green in front. R++ turns everything but the left side by two, away from you. D++ turns everything but the top by two, to the right. With -- it goes the other way.",
  picture:
    "The scrambled Megaminx, folded open: on the left the top with the sides around it, on the right the bottom with the others",
  replay:
    "To follow with your own Megaminx, scramble it the same way first, with white on top and dark green in front.",
  useScramble:
    "Type or paste the scramble for a Megaminx, such as R++ D-- and so on. Hold it with white on top and dark green in front.",
  wrongMove: (part) =>
    `“${part}” is no move of a Megaminx scramble. There are only R++, R--, D++, D--, U and U'.`,
};

export const minxHint = {
  count: (count) =>
    `Begin with the white star. The app needs ${count} ${count === 1 ? "turn" : "turns"} for it. Do you find a way of your own?`,
  done: "The white star is already there! So go on with the white corners.",
  edges: () =>
    "These 5 edges belong to the star. The other colour of each one says to which side it goes.",
  first: (moves) =>
    `Hold it like for the scramble. The small letters turn the whole Megaminx, until white is below. The first edge is in its place after \`${moves}\`.`,
  turns: (moves) =>
    `And this is the whole star, again from the start: \`${moves}\`. Then go on with the white corners.`,
};

export const minxAdvice = {
  inPairs:
    "Now the number of moves counts. Putting a corner and its edge in together saves about 100 of them. Then come the algorithms for the last layer.",
  nextPair:
    "You know the moves. Now look for the next pair while your hands still turn. Most of the time goes into looking, and not into turning.",
};

export const minxSheet = {
  picture: "The Megaminx before the moves",
  letters: {
    U: "top",
    F: "front",
    R: "right",
    L: "left",
    DR: "below on the right",
    DL: "below on the left",
  },
  moves: {
    side: "`R` one turn, clockwise when you look at this side",
    back: "`R'` the other way",
    twice: "`R2` two turns, `R2'` two turns back. Five are all the way round",
  },
};

export const minxSheetPages = {
  minxLower: "The white side and the edges above it",
  minxUpwards: "Up to the last layer",
  minxTop: "The last layer",
  minxFastLayers: "Pairs, and the grey star",
};

export const minxSheetLists = {
  minxFast: [
    "The grey star is there, and everything below the top is done. First one algorithm makes the whole top grey. Then the corners change places, and at last the edges.",
    "The pictures show the top from above, with the front below. The thin bars are the stickers on the sides. Dark stickers do not matter yet.",
    "Turn only the top until it looks like the picture. Your colours can be others. For the last edges, first turn the top until the corners match.",
  ],
};

export const minxSheetLegends = {
  minxLower: [
    "Hold the Megaminx with white below and grey on top, until the end. “Turn the whole Megaminx” means: white stays below, and another side comes to the front.",
    "The pictures show it before the moves. Dark stickers do not matter yet. Does yours have the colours in other places? Begin with white all the same, and compare with the centres.",
  ],
  minxUpwards: [
    "Everything as on a cube from here on, only more often. White stays below, and dark stickers do not matter yet.",
  ],
  minxTop: [
    "The pictures show the top from above, with the front below. The thin bars are the stickers on the sides. Dark stickers do not matter yet.",
  ],
  minxFastLayers: [
    "Corner and edge go in together, as a pair. You should already be able to solve a Megaminx.",
    "White stays below, and dark stickers do not matter yet. The white star comes first, as always.",
  ],
};

export const minxSheetStages = {
  minxStar: {
    cases: {
      turn: "The other colour is on its own side:",
      flipped: "White is on the side of the other colour:",
    },
    points: [
      "Bring each white edge to the side of its other colour, and turn this side until white meets white.",
      "The upper sides are still free. Turn them as you like.",
    ],
  },
  minxCorners: {
    cases: {
      right: "White on the right:",
      left: "White on the left:",
      front: "White in front:",
    },
    points: [
      "The gap is just below the front. Bring the corner with white and the two colours beside the gap above it.",
      "In a wrong gap? `DR F DR'` takes it out.",
    ],
  },
  minxEdges: {
    cases: {
      left: "It matches the left side:",
      right: "It matches the right side:",
    },
    points: [
      "Bring the edge just above the side that it matches.",
      "In a wrong gap? The same moves take it out.",
    ],
  },
  minxSides: {
    cases: {
      right: "Corner, colour of the front in front:",
      front: "Corner, colour of the front on the right:",
      edgeFront: "Edge, colour of the front in front:",
      edgeTop: "Edge, colour of the front on top:",
    },
    points: [
      "Side after side: first the edge on the left (only the front turns), then the corner below, then the edge on the right.",
      "`F'` brings the gap up to the right, and `F` at the end brings everything back.",
      "For the last case, turn the top until the edge is above the right side.",
    ],
  },
  minxUpper: {
    cases: {
      right: "Lower colour on the right:",
      front: "Lower colour in front:",
      top: "Lower colour on top:",
    },
    points: [
      "The gap is in front on the right. Turn the top until its corner is above it.",
      "In a wrong gap? `R U R'` takes it out.",
    ],
  },
  minxRing: {
    cases: {
      front: "It matches the front, and goes to the right:",
      top: "It matches the right side, and goes to the front:",
    },
    points: [
      "Look for an edge on top without grey. Turn the top until the colour on its side matches.",
      "Only edges with grey on top? Do the moves for a wrong one once, and it comes out.",
    ],
  },
  minxTopStar: {
    cases: {
      apart: "A good one between the two wrong ones:",
      beside: "The two wrong ones side by side:",
    },
    points: [
      "Only look at the 5 edges. Four are wrong? Do one of the two, and look again.",
    ],
  },
  minxTopEdges: {
    cases: { two: "In front and on the left match" },
    points: [
      "Turn the top until as many edges as possible match the sides. Hold two that match side by side in front and on the left.",
      "No two like that? Do the moves from any side, and look again.",
    ],
  },
  minxTopCorners: {
    cases: { two: "At the back and on the right are in their places" },
    points: [
      "A corner is in its place if it has the colours of the three sides around it, also if it is twisted.",
      "Hold two like that, side by side, at the back and on the right. No two like that? Do the moves from any side, and look again.",
    ],
  },
  minxTwist: {
    cases: {
      right: "Grey is on the right:",
      front: "Grey is in front:",
    },
    points: [
      "Always work in front on the right, until grey is on top. Then turn only the top (`U`) to the next twisted corner.",
      "Below, it looks mixed up in between. After the last corner, everything is right again.",
    ],
  },
  minxPairs: {
    cases: {
      right: "White side, pair from the left:",
      left: "White side, pair from the right:",
      sideRight: "Five sides, into the right:",
      sideFront: "Five sides, into the front:",
      upperRight: "Upper row, into the right:",
      upperFront: "Upper row, into the front:",
    },
    points: [
      "First bring the corner and its edge side by side, with matching colours. Open a side for that, and close it again.",
      "At the five sides, the edge on the left goes in alone first. Then the front turns away, and comes back at the end.",
    ],
  },
};

export const minxSessions = {
  minxMeet: {
    title: "Meet the Megaminx",
    goal: "Everybody can read a move, and has a white star.",
    rounds: [
      {
        title: "The pieces",
        task: "Hold white below and grey on top. Count the corners of one side. Then find an edge and a corner, and say which centres they belong to.",
        checks: [
          "They tell the pieces apart: an edge has two stickers, a corner has three.",
          "Ask: can a centre go to another side? No. It always shows the colour of its side.",
        ],
        help: "On some of them the colours are in other places. That is fine. Everybody begins with white, and compares with their own centres.",
      },
      {
        title: "The white star",
        task: "Scramble your Megaminx, and make the white star. Bring each white edge to the side of its other colour first, and then down.",
        checks: [
          "The other colour of each edge matches too, and not only white.",
          "They say `DR` and `DL` for the two lower sides, and turn the right one.",
        ],
        help: "Ask: which other colour does this edge have? Where is this centre? With these two questions, most of them find the way alone.",
      },
    ],
  },
  minxLower: {
    title: "The white side and the edges above",
    goal: "Everybody has the lower part of the Megaminx, up to the first edges.",
    rounds: [
      {
        title: "The white corners",
        task: "Bring a corner above its gap, just below the front. White on the right: `DR F DR'`. White on the left: `DL' F' DL`. White in front: `DR F2 DR' F' DR F DR'`.",
        checks: [
          "They choose the corner by all three colours, and not only by white.",
          "They turn the whole Megaminx to the next gap, and white stays below.",
        ],
        help: "Say it in words: open, bring it, close. Who knows a cube already knows these moves: it is `R U R'`, one floor lower.",
      },
      {
        title: "The lower edges",
        task: "Now the 5 edges between the lower sides. The edge matches on the right: `F' DL' F DL F DR F' DR'`. On the left: `F DR F' DR' F' DL' F DL`.",
        checks: [
          "Before they start, the edge touches the side whose colour it has.",
          "The first turn goes away from the gap.",
        ],
        help: "Let one read the moves aloud, and the other one turns. After two edges they swap. A finished corner goes out and comes back, so nobody stops in the middle.",
      },
    ],
  },
  minxSides: {
    title: "The five sides",
    goal: "Everybody has finished the lower half of all five upper sides.",
    rounds: [
      {
        title: "Edge and corner",
        task: "Take the front side. First bring the edge on the left to its place, only with the front. Then the corner below: `F' R U R' F` if the colour of the front is in front, or `F2' U' F2` if it is on the right.",
        checks: [
          "They turn the front back at the end.",
          "They know which side is free, and use only free sides to bring pieces.",
        ],
        help: "Let them do `F'` first and stop. Now it looks like a cube with one gap, and they know what to do.",
      },
      {
        title: "All five sides",
        task: "Now the edge on the right, and then go around, side after side: edge, corner, edge. Everybody goes as far as they can.",
        checks: [
          "They go around in one direction, and finish a side before the next one.",
          "They find out alone which of the two ways an edge needs.",
        ],
        help: "This is the longest part. Let them count finished sides aloud. A Megaminx with three sides done is a good end for today.",
      },
    ],
  },
  minxUpper: {
    title: "Up to the last layer",
    goal: "Only the top is left on every Megaminx.",
    rounds: [
      {
        title: "The upper corners",
        task: "Turn the top until a corner is above its gap in front on the right. The lower colour is on the right: `R U R'`. In front: `F' U' F`. On top: `R U2 R' U' R U R'`.",
        checks: [
          "They look for the lower colour, and not for the front.",
          "Only the top turns to bring a corner. Nothing else is free.",
        ],
        help: "Who mixes up the cases can always do `R U R'` and look again. That costs moves, but breaks nothing.",
      },
      {
        title: "The upper edges",
        task: "Now the 5 edges above them, as in the middle layer of a cube: `U R U' R' U' F' U F` to the right, and `U' F' U F U R U' R'` to the front.",
        checks: [
          "They look for an edge without grey.",
          "They hold the matching side in front, or on the right, before they start.",
        ],
        help: "Only grey edges on top? Then one is in a wrong gap. Do the moves for this gap once, and it comes out.",
      },
    ],
  },
  minxLast: {
    title: "The grey side",
    goal: "Everybody has solved a Megaminx with your help.",
    rounds: [
      {
        title: "The grey edges",
        task: "Make the grey star with `F R U R' U' F'` or `F U R U' R' F'`. Then match the edges with `R U R' U R U2' R'`.",
        checks: [
          "They count the edges first, and do not look at the corners.",
          "They turn the top and count the matches, before they do the moves.",
        ],
        help: "Lost the count? Do the moves from any side, and look again. After two or three times it always fits.",
      },
      {
        title: "The grey corners",
        task: "Bring the corners to their places with `U' R' U L U' R U L'`. Then twist them with `R' DR' R DR`, always in front on the right, and only turn the top in between.",
        checks: [
          "Before they twist, all five corners are in their places.",
          "They finish all four moves, and do not turn the whole Megaminx between two corners.",
        ],
        help: "At the end everybody holds the Megaminx still, and only the four moves and the top turn. Stay beside them. A mistake here is sad after such a long way.",
      },
    ],
  },
  minxWhole: {
    title: "A whole Megaminx, alone",
    goal: "Everybody has solved a whole Megaminx, with or without the sheet.",
    rounds: [
      {
        title: "From scrambled to solved",
        task: "Scramble your Megaminx well, and solve it. Look at your sheet when you do not know how to go on.",
        checks: [
          "They know which part comes next.",
          "Ask which moves they already know without the sheet, and be glad with them.",
        ],
        help: "It takes long, so make a short break after the five sides. Do not take the Megaminx out of their hands. Let them find the part on the sheet.",
      },
    ],
  },
  minxFastPairs: {
    title: "Two pieces at once",
    goal: "Everybody puts a corner and its edge in together.",
    rounds: [
      {
        title: "Pairs at the white side",
        task: "Work in pairs, with a solved Megaminx. One of you does `DR F DR'` or `DL' F' DL`, and turns the front a little. The other one puts both back in with `DR F' DR'` or `DL' F DL`.",
        checks: [
          "They see the corner and the edge as one piece.",
          "They turn the front first, and then they open the gap.",
        ],
        help: "Not together? Open a side, bring the edge beside its corner, and close it. Let them watch both pieces, and not the moves.",
      },
      {
        title: "Pairs further up",
        task: "Scramble your Megaminx, and go up to the last layer. Use pairs for the five sides and for the upper row.",
        checks: [
          "At the five sides, the left edge goes in first, and then the pair.",
          "They look for the next pair while they put one in.",
        ],
        help: "Who is stuck puts one piece in after the other, as before. The next pair comes soon.",
      },
    ],
  },
  minxFastFace: {
    title: "The whole top grey",
    goal: "Everybody makes the top grey with one or two algorithms.",
    rounds: [
      {
        title: "Sune and its brothers",
        task: "Work in pairs, with a solved Megaminx. One of you does `R U2 R' U' R U' R'` or `R U R' U R U2' R'`, and turns the top a little. The other one finds the case on the sheet, and solves the top with it.",
        checks: [
          "They look at the grey stickers on the sides, and not only at the top.",
          "They hold it as in the picture before they start.",
        ],
        help: "Let them say where the grey stickers look: to the front, to the right. Two cases are enough for today.",
      },
      {
        title: "Five cases",
        task: "Now all five short ones from the sheet. One of you mixes with any of them, the other one solves it.",
        checks: [
          "Nobody learns two new cases at the same time.",
          "For another case they do a short one, and look again.",
        ],
        help: "The trainer in the app brings back the cases that they do not know well. Five minutes a day are better than an hour a week.",
      },
    ],
  },
  minxFastLast: {
    title: "The last corners and edges",
    goal: "Everybody finishes the grey side with a few algorithms.",
    rounds: [
      {
        title: "The corners",
        task: "Work in pairs, with a solved Megaminx. One of you does `R2 U2 R2' U R2 U2 R2'`, and turns the top. The other one looks for the two sides with a pair, holds them on the left and at the back on the right, and does `R2 U2' R2' U' R2 U2' R2'`.",
        checks: [
          "A pair is two corners on one side with the same colour.",
          "They count the pairs before they choose the algorithm.",
        ],
        help: "These seven moves go two, two, two, one, two, two, two. Let them say the numbers aloud.",
      },
      {
        title: "The edges",
        task: "Now the last edges. Two match side by side: hold them in front and on the left, and do `R U R' U R' U' R2 U' R' U R' U R U2'`. Everything else takes two algorithms.",
        checks: [
          "The corners match the sides before they count the edges.",
          "They know in which direction the three edges have to go.",
        ],
        help: "One algorithm is enough for today: done twice, it also goes the other way round.",
      },
    ],
  },
};
