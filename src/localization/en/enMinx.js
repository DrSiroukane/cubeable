// The English words of the lessons about a Megaminx, which belong to en.js.
import {
  makeFaceSteps,
  nameFaceCases,
} from "../../puzzles/megaminx/minxCases.js";
import { quiz as quizOfCube } from "./enQuestions.js";

const COLOURS = {
  U: "grey",
  D: "white",
  F: "light green",
  R: "pink",
  L: "orange",
  C: "cream",
  G: "light blue",
  H: "dark blue",
  J: "yellow",
  K: "red",
  N: "purple",
  B: "dark green",
};

const nameColours = (piece) =>
  [...piece].map((letter) => COLOURS[letter]).join(" and ");

const KINDS = {
  1: "That is a centre: it has 1 sticker.",
  2: "That is an edge: it has 2 stickers.",
  3: "That is a corner: it has 3 stickers.",
};

const sayKind = ({ count }) => KINDS[count];

const NAMES = {
  U: "U",
  F: "F",
  R: "R",
  L: "L",
  H: "DR",
  J: "DL",
};

const MEANINGS = {
  U: "up, the top",
  F: "the front",
  R: "right",
  L: "left",
  H: "down right, the lower side on the right",
  J: "down left, the lower side on the left",
};

export const minxQuestions = {
  minxCorner: {
    ask: "Tap a corner.",
    right: "Right! A corner has 3 stickers, and there are 20 corners.",
    wrong: sayKind,
  },
  minxEdge: {
    ask: "Tap an edge.",
    right: "Right! An edge has 2 stickers, and there are 30 edges.",
    wrong: sayKind,
  },
  minxCentre: {
    ask: "Tap a centre.",
    right:
      "Right! A centre has 1 sticker, and it never leaves its place. It shows the colour of its side.",
    wrong: sayKind,
  },
  minxLetter: {
    ask: ({ letter }) => `Tap the side that \`${NAMES[letter]}\` turns.`,
    right: ({ letter }) =>
      `Right! \`${NAMES[letter]}\` means ${MEANINGS[letter]}.`,
    wrong: ({ letter }) =>
      `Not that one. \`${NAMES[letter]}\` means ${MEANINGS[letter]}.`,
  },
};

export const minxExplanations = {
  minxWhiteBelow: () =>
    "First hold the white centre below, with grey on top. It stays like that until the end.",
  minxStarTurn: ({ pieces: [piece] }) =>
    `The ${nameColours(piece)} edge: bring it to the side of its own colour, with that colour on it. Then turn this side until white meets white.`,
  minxCornerRight: ({ pieces: [piece] }) =>
    `The ${nameColours(piece)} corner is above its gap, and white is on the lower right side: \`DR F DR'\`. If moves come before that, they bring it there.`,
  minxCornerLeft: ({ pieces: [piece] }) =>
    `The ${nameColours(piece)} corner is above its gap, and white is on the lower left side: \`DL' F' DL\`. If moves come before that, they bring it there.`,
  minxCornerFront: ({ pieces: [piece] }) =>
    `The ${nameColours(piece)} corner is above its gap, and white looks at you: \`DR F2 DR'\` turns it, then \`F'\`, and \`DR F DR'\` puts it in.`,
  minxCornerOut: () =>
    "This corner is in a wrong gap. The same three moves take it out.",
  minxEdgeRight: ({ pieces: [piece] }) =>
    `The ${nameColours(piece)} edge matches the lower right side. Turn it away with \`F'\`. Then \`DL' F DL\`, \`F\`, \`DR F' DR'\` puts it in.`,
  minxEdgeLeft: ({ pieces: [piece] }) =>
    `The ${nameColours(piece)} edge matches the lower left side. Turn it away with \`F\`. Then \`DR F' DR'\`, \`F'\`, \`DL' F DL\` puts it in.`,
  minxEdgeOut: () => "This edge is in a wrong gap. The same moves take it out.",
  minxSideFirst: ({ pieces: [piece] }) =>
    `The ${nameColours(piece)} edge comes to the front side, with its ${COLOURS[[...piece].find((letter) => "FRCGL".includes(letter))]} sticker in front. Then turn the front until it is below on the left.`,
  minxSideCornerRight: ({ pieces: [piece] }) =>
    `The ${nameColours(piece)} corner: \`F'\` brings its gap up to the right. The corner is above it, so \`R U R'\` puts it in, and \`F\` turns everything back.`,
  minxSideCornerFront: ({ pieces: [piece] }) =>
    `The ${nameColours(piece)} corner: turn its gap up to the top right with \`F2'\`. \`U'\` brings the corner there, and \`F2\` takes it down.`,
  minxSideCornerOut: () =>
    "This corner is in a wrong gap. The same moves take it out.",
  minxSideEdgeFront: ({ pieces: [piece] }) =>
    `The ${nameColours(piece)} edge: \`F'\` brings its gap up to the right. Then come the moves of the middle layer of a cube, \`U R U' R' U' F' U F\`, and \`F\` turns everything back.`,
  minxSideEdgeTop: ({ pieces: [piece] }) =>
    `The ${nameColours(piece)} edge: \`F'\` brings its gap up to the right. Then come the moves of the middle layer of a cube, \`U' F' U F U R U' R'\`, and \`F\` turns everything back.`,
  minxSideEdgeOut: () =>
    "This edge is in a wrong gap. The same moves take it out.",
  minxUpperRight: ({ pieces: [piece] }) =>
    `The ${nameColours(piece)} corner is above its gap, and the colour of the lower side is on the right: \`R U R'\`.`,
  minxUpperFront: ({ pieces: [piece] }) =>
    `The ${nameColours(piece)} corner is above its gap, and the colour of the lower side is in front: \`F' U' F\`.`,
  minxUpperTop: ({ pieces: [piece] }) =>
    `The ${nameColours(piece)} corner is above its gap, and the colour of the lower side is on top: \`R U2 R'\` turns it, then \`U'\`, and \`R U R'\` puts it in.`,
  minxUpperOut: () =>
    "This corner is in a wrong gap. The same three moves take it out.",
  minxRingFront: ({ pieces: [piece] }) =>
    `The ${nameColours(piece)} edge matches the front side and belongs on the right: \`U R U' R'\`, then \`U' F' U F\`.`,
  minxRingTop: ({ pieces: [piece] }) =>
    `The ${nameColours(piece)} edge matches the right side and belongs in front: \`U' F' U F\`, then \`U R U' R'\`.`,
  minxRingOut: () => "This edge is in a wrong gap. The same moves take it out.",
  minxStarApart: () =>
    "Two edges are not grey on top, and a good one is between them. Hold one of the two in front and the other at the back on the right: `F`, `R U R' U'`, `F'`.",
  minxStarBeside: () =>
    "Two edges beside each other are not grey on top. Hold them in front and on the right: `F`, `U R U' R'`, `F'`.",
  minxStarFour: () =>
    "Only one edge is grey on top. One algorithm makes three of them, and then one more finishes the star.",
  minxTurnTop: () =>
    "Turn the top until its pieces are above the colours that they match.",
  minxTopEdgesOnce: () =>
    "Two edges beside each other match. Hold them in front and on the left: `R U R' U R U2' R'`. Then turn the top until all five match.",
  minxTopEdgesAgain: () =>
    "One algorithm is not enough here. Do `R U R' U R U2' R'`, and then we look again.",
  minxTopCornersOnce: () =>
    "Three corners have to change places. Hold the two others at the back and on the right: `U' R' U L`, then `U' R U L'`.",
  minxTopCornersAgain: () =>
    "One algorithm is not enough here. Do `U' R' U L U' R U L'`, and then we look again.",
  minxTwistAll: () =>
    "All the corners are in their places, but some are twisted. Hold a twisted one in front on the right, and do `R' DR' R DR` until grey is on top. Then only turn the top to bring the next one there. The sides look mixed up in between. The last turn puts everything right.",

  minxPair: ({ pieces: [corner, edge] }) =>
    `The ${nameColours(corner)} corner and the ${nameColours(edge)} edge go in together. First they come side by side, then the gap opens, and they go in.`,
  minxPairOut: () =>
    "These pieces are in a wrong gap. Three moves take them out.",
  minxSidePair: ({ pieces: [corner, edge] }) =>
    `The ${nameColours(corner)} corner and the ${nameColours(edge)} edge go in together, while the front side is turned away.`,
  minxSidePairOut: () =>
    "These pieces are in a wrong gap. The gap turns up, three moves take them out, and it turns back.",
  minxUpperPair: ({ pieces: [corner, edge] }) =>
    `The ${nameColours(corner)} corner and the ${nameColours(edge)} edge go in together, as on a cube.`,
  minxUpperPairOut: () =>
    "These pieces are in a wrong gap. Three moves take them out.",
  minxFaceUp: ({ pieces }) =>
    `The grey star is there, and ${pieces.length} corners are not grey on top yet. One algorithm turns them all up.`,
  minxLastCornersOnce: () =>
    "All of the top is grey. Now the corners change places, with one algorithm, and the top turns until they match.",
  minxLastCornersAgain: () =>
    "All of the top is grey. The corners need two algorithms here. This is the first one.",
  minxLastEdgesOnce: () =>
    "Only edges are left. This algorithm finishes everything.",
  minxLastEdgesAgain: () =>
    "Only edges are left. They need more than one algorithm here. This is the first one.",
};

const quiz = {
  ...quizOfCube,
  text: [
    "Answer by tapping the Megaminx. Drag it to look at the other sides. Take your time: a wrong answer does no harm.",
  ],
};

const CORNER_NAMES = {
  URF: "front right",
  ULF: "front left",
  ULG: "left",
  UCG: "back",
  URC: "right",
};

const SIDE_NAMES = {
  F: "to the front",
  R: "to the right",
  C: "to the back right",
  G: "to the back left",
  L: "to the left",
};

const NUMBERS = { 2: "Two", 3: "Three", 4: "Four", 5: "Five" };

const nameFace = (count, number) => `${NUMBERS[count]} wrong, no. ${number}`;

export const minxCases = {
  ...nameFaceCases(nameFace),
  "minxLastCorners/short": "Two matching pairs",
  "minxLastCorners/long": "No pair",
  "minxLastEdges/one": "Front and left match",
  "minxLastEdges/two": "Both at the back match",
  "minxLastEdges/three": "None matches, front goes back left",
  "minxLastEdges/four": "None matches, front goes back right",
};

const faceSteps = makeFaceSteps((count, number, corners) => ({
  title: nameFace(count, number),
  text: [
    `Hold it so that the grey stickers of these corners look here: ${corners
      .map(({ place, side }) => `${CORNER_NAMES[place]} ${SIDE_NAMES[side]}`)
      .join(", ")}.`,
    "All the other grey stickers are on top already.",
  ],
  notes: ["The whole top is grey!"],
}));

const pickFaces = (names) =>
  Object.fromEntries(names.map((name) => [name, faceSteps[name]]));

export const minxLessons = {
  minxMeet: {
    title: "Meet the Megaminx",
    steps: {
      shape: {
        title: "Twelve sides",
        text: [
          "This is the Megaminx. It has 12 sides with 5 corners each, and 12 colours.",
          "It looks much harder than a cube, but it is the cube's big brother. It turns in the same way, and you solve it with tricks that you know from the 3x3.",
          "It only takes longer, as there are more pieces. Can you already solve a 3x3? Then you can do this. If not, learn that first.",
        ],
      },
      edges: {
        title: "The 30 edges",
        text: [
          "Now only the edges have their colours. An edge has 2 stickers, as on a cube.",
          "It belongs between the two centres of its colours.",
        ],
      },
      corners: {
        title: "The 20 corners",
        text: [
          "And these are the corners, with 3 stickers each. Three sides meet there, as on a cube.",
          "That is why the moves of a cube work here too.",
        ],
      },
      centres: {
        title: "The 12 centres",
        text: [
          "A centre has 1 sticker, and it never leaves its place. So it tells you the colour of its side.",
          "Opposite sides: grey and white, light green and dark green, pink and purple, orange and red, cream and yellow, light blue and dark blue.",
        ],
      },
      hold: {
        title: "How to hold it",
        text: [
          "Hold white below and grey on top. Light green is in front here, with pink on the right and orange on the left.",
          "Below the front there are two more sides that you can see: dark blue on the right, and yellow on the left. They hang downwards, and you will need them a lot.",
          "On yours, some colours are in other places? That changes nothing: begin with white, and always compare with the centres.",
        ],
      },
      quiz,
    },
  },
  minxMoves: {
    title: "Read the moves",
    steps: {
      letters: {
        title: "Four letters that you know",
        text: [
          "`U` is the top (up), `F` the front, `R` right and `L` left, as on a cube.",
          "The letter alone turns the side clockwise, if you look straight at it. With a `'` it turns the other way.",
        ],
        notes: [
          "`U` turns the top. `U'` turns it back.",
          "`F` turns the front. `F'` turns it back.",
          "`R` turns the right side. `R'` turns it back.",
          "`L` turns the left side. `L'` turns it back.",
        ],
      },
      lower: {
        title: "Two letters for more sides",
        text: [
          "A Megaminx has more sides, so some have two letters. `DR` is one side: down right. `DL` is down left.",
          "`BR` and `BL` are at the back, on the right and on the left. You need them only now and then.",
        ],
        notes: [
          "`DR` turns the lower side on the right. `DR'` turns it back.",
          "`DL` turns the lower side on the left. `DL'` turns it back.",
          "`BR` turns the side at the back on the right.",
          "`BL` turns the side at the back on the left.",
        ],
      },
      five: {
        title: "Five turns are all the way round",
        text: [
          "A side has 5 corners. So one turn is smaller than on a cube, and only after 5 turns everything is as it was.",
        ],
        notes: [
          "One.",
          "Two.",
          "Three.",
          "Four: one is missing.",
          "Five: solved.",
        ],
      },
      double: {
        title: "Turns by two",
        text: [
          "`R2` is `R` twice. On a cube it does not matter which way you go. Here it does.",
          "So there is also `R2'`: twice the other way.",
        ],
        notes: ["`R2`: two turns clockwise.", "`R2'`: two turns back."],
      },
      whole: {
        title: "Turn the whole Megaminx",
        text: [
          "The small letters turn the whole Megaminx in your hands. Nothing gets mixed up.",
          "You nearly only need `y`: it brings the next side to the front, and white stays below.",
        ],
        notes: [
          "`y` turns it on the table, like `U`: the right side comes to the front.",
          "`x` turns it like `R`.",
          "`z` turns it like `F`.",
        ],
      },
      quiz,
      practice: {
        title: "Your first turn",
        text: [
          "This Megaminx is one move away from solved. Which side does not match? Turn it.",
          "Swipe over a side, or drag with the mouse. Or use the buttons.",
          "Turned too little? Turn on in the same direction.",
        ],
      },
    },
  },
  minxStar: {
    title: "1. The white star",
    steps: {
      goal: {
        title: "The goal",
        text: [
          "You are looking from below. The white centre and the 5 white edges make a star.",
          "The other colour of each edge must match too: the edge with white and dark blue touches the dark blue centre.",
        ],
      },
      turn: {
        title: "One turn is enough",
        text: [
          "Find a white edge. Bring it to the side of its other colour, so that this colour touches its own centre.",
          "Here it is there already: dark blue is on the dark blue side, and white is on the side next to it. Turn the dark blue side until white meets white.",
        ],
        notes: ["`DR2'`: the edge goes down into the star."],
      },
      flipped: {
        title: "White on the wrong side",
        text: [
          "Here the edge is at the dark blue side too, but the white sticker is on it. A turn would bring it to the star the wrong way round.",
          "So it makes a little trip over the next side, and comes back the right way round.",
        ],
        notes: [
          "`F'` takes it up to the right.",
          "`R'` takes it down again. Now dark blue is on dark blue.",
          "`DR2` brings it into the star.",
        ],
      },
      far: {
        title: "From far away",
        text: [
          "The upper sides are still free. Turn them as you like, until the edge comes to the side of its colour.",
          "Look at the sticker that is not white: that one has to reach its own side.",
        ],
        notes: [
          "`U2` brings it to the front.",
          "`F2` takes it down to the dark blue side, with dark blue on it.",
          "`DR2'` brings it into the star.",
        ],
      },
      stuck: {
        title: "In the star, but the wrong way round?",
        text: [
          "Take it out, and put it in again.",
          "The other edges of the star stay, as each side has only one of them.",
        ],
        notes: [
          "`DR2` takes it out.",
          "`F'` takes it up to the right.",
          "`R'` takes it down again, the right way round.",
          "`DR2` brings it back into the star.",
        ],
      },
      practice: {
        title: "Practise: one or two edges",
        text: [
          "Look for the white edge that is missing. Which side has its other colour?",
          "Bring it there first, and only then turn this side.",
        ],
      },
      mixed: {
        title: "Practise: the whole star",
        text: [
          "Now all 5 edges, one after the other. Turn the Megaminx with `y` to see the next side.",
          "Drag it to look at it from below.",
        ],
      },
    },
  },
  minxCorners: {
    title: "2. The white corners",
    steps: {
      goal: {
        title: "The goal",
        text: [
          "Now the 5 white corners. Then the whole white side is finished, and all around it the colours match.",
        ],
      },
      find: {
        title: "Which corner goes there?",
        text: [
          "Look at the lowest corner of the front side. Just below it is a gap, between the two lower sides. That is where we work, all the time.",
          "Here this gap needs the corner with white, dark blue and yellow. It is just above it, in the lowest corner of the front.",
          "If it is somewhere else, the upper sides bring it there. They are all still free.",
        ],
      },
      right: {
        title: "White on the right",
        text: [
          "The corner is above the gap, and white is on the lower right side. Then do `DR F DR'`.",
          "You know this one: it is `R U R'` of the cube, one floor lower. `DR` is your right hand, and the front is your top.",
        ],
        notes: [
          "`DR` opens the gap.",
          "`F` brings the corner to it.",
          "`DR'` closes it again. The corner is in!",
        ],
      },
      left: {
        title: "White on the left",
        text: [
          "The mirror image: white is on the lower left side. Then do `DL' F' DL`.",
        ],
        notes: [
          "`DL'` opens the gap from the other side.",
          "`F'` brings the corner to it.",
          "`DL` closes it again.",
        ],
      },
      front: {
        title: "White looks at you",
        text: [
          "If white is in front, the corner cannot go in at once. First three moves turn it, so that white is on the right.",
          "Then it goes in as always.",
        ],
        notes: [
          "`DR F2 DR'`: white does not look at you any more.",
          "`F'` brings it above the gap, with white on the right.",
          "`DR F DR'`: in!",
        ],
      },
      stuck: {
        title: "In a gap, but wrong?",
        text: [
          "A white corner can be below already, but twisted or in a wrong gap. Then the same moves take it out.",
        ],
        notes: [
          "`DR F DR'` takes it out.",
          "`F'` brings it above the gap again, with white on the right.",
          "`DR F DR'` puts it in the right way round.",
        ],
      },
      practice: {
        title: "Practise: one corner",
        text: [
          "One white corner is missing. Is its gap not in front? Turn the whole Megaminx with `y`.",
          "Then look where white is: on the right `DR F DR'`, on the left `DL' F' DL`.",
        ],
      },
      mixed: {
        title: "Practise: all the white corners",
        text: [
          "The star is done. Put in all 5 corners, one after the other. Bring the next gap to the front with `y`.",
        ],
      },
    },
  },
  minxEdges: {
    title: "3. The lower edges",
    steps: {
      goal: {
        title: "The goal",
        text: [
          "Between the lower sides there are 5 edges. After this, the lower half is nearly finished.",
          "It is the middle layer of the cube, again one floor lower.",
        ],
      },
      find: {
        title: "Which edge goes there?",
        text: [
          "The gap is below the front, straight between the two lower sides. Here it needs the edge with dark blue and yellow.",
          "Find it: it is at the front side, just above dark blue. Its dark blue sticker is on the dark blue side, and yellow looks at you.",
          "If it is somewhere else, bring it there with the upper sides.",
        ],
      },
      right: {
        title: "It matches the right side",
        text: [
          "The edge touches the lower right side, and its colour matches there. The other colour, on the front, says where it goes: to the left.",
          "First turn it away from there, and then do two short groups of three moves.",
        ],
        notes: [
          "`F'`: away from its goal.",
          "`DL' F DL`: the corner of the left side comes out, beside its edge.",
          "`F`: back.",
          "`DR F' DR'`: both go in together.",
        ],
      },
      left: {
        title: "It matches the left side",
        text: [
          "The mirror image: the edge touches the lower left side, and its colour matches there.",
        ],
        notes: [
          "`F`: away from its goal.",
          "`DR F' DR'`: the corner comes out, beside its edge.",
          "`F'`: back.",
          "`DL' F DL`: both go in together.",
        ],
      },
      stuck: {
        title: "In a gap, but wrong?",
        text: [
          "The edge is in its gap, but the wrong way round? Or in another gap? Then do the same moves once. They put any other edge in, and take this one out.",
        ],
        notes: [
          "Take it out with the moves for the right side.",
          "`F2'` brings it back down to the right, where it matches.",
          "Put it in with the same moves.",
        ],
      },
      practice: {
        title: "Practise: one edge",
        text: [
          "One edge is missing. Bring its gap below the front with `y`.",
          "Which side does it match? On the right: `F'`, `DL' F DL`, `F`, `DR F' DR'`. On the left: `F`, `DR F' DR'`, `F'`, `DL' F DL`.",
        ],
      },
      mixed: {
        title: "Practise: all the lower edges",
        text: [
          "All 5 edges, one after the other. Do not worry if a finished corner goes away for a moment: it comes back.",
        ],
      },
    },
  },
  minxSides: {
    title: "4. The five sides",
    steps: {
      goal: {
        title: "The goal",
        text: [
          "Now it goes up, side after side. Each of the 5 upper sides gets its lower half: an edge on the left, a corner in the middle, and an edge on the right.",
          "This is the longest part. But there is nothing new in it, only the tricks that you know.",
        ],
      },
      first: {
        title: "First the edge on the left",
        text: [
          "The front is still free, so this one is like the white star: bring the edge to the front side, with its light green sticker in front.",
          "Then turn the front until the edge is below on the left, where its other colour matches.",
        ],
        notes: [
          "`R` brings the edge to the front side, with light green in front.",
          "`F2` turns it down to the left. Yellow meets yellow.",
        ],
      },
      corner: {
        title: "Then the corner",
        text: [
          "The gap for the corner is at the very bottom, and there is no room to work. So turn the front, and the gap comes up to the right.",
          "There it looks like a cube: the gap is between the front and the right side. Put the corner in with `R U R'`, and turn the front back.",
          "Before you begin, the corner must be on the front, just beside the gap on the right, with light green in front. Then it is above the gap after the first turn.",
        ],
        notes: [
          "`F'`: the gap comes up to the right.",
          "`R U R'`: the corner goes in.",
          "`F`: everything back.",
        ],
      },
      cornerFront: {
        title: "The corner, the other way",
        text: [
          "Is light green not in front, but on the right? Then the front itself opens the gap: turn it by two.",
        ],
        notes: [
          "`F2'`: the gap goes up to the top right.",
          "`U'` brings the corner there.",
          "`F2`: down with both.",
        ],
      },
      edge: {
        title: "And the edge on the right",
        text: [
          "Again the front turns away, so that the gap comes up to the right. Then come the moves of the middle layer of the cube.",
          "Here the edge has its light green sticker in front, so it goes to the right: `U R U' R' U' F' U F`.",
        ],
        notes: [
          "`F'`: the gap comes up to the right.",
          "`U R U' R'`, then `U' F' U F`: the edge goes in.",
          "`F`: everything back. The side is done!",
        ],
      },
      edgeTop: {
        title: "Light green is on top",
        text: [
          "Is the light green sticker on top, and dark blue on the side? Then turn the top until the edge is above the right side, and go in from there.",
        ],
        notes: [
          "`F'`: the gap comes up to the right.",
          "`U' F' U F`, then `U R U' R'`: the edge goes in.",
          "`F`: everything back.",
        ],
      },
      around: {
        title: "Now four more times",
        text: [
          "Turn the Megaminx with `y`, and do the same with the next side: left edge, corner, right edge.",
          "Go around in one direction. The sides that are not done yet are free, so use them to bring pieces to where you need them.",
          "A piece is in a wrong gap? Do the moves for this gap once, and it comes out.",
        ],
      },
      practice: {
        title: "Practise: one piece",
        text: [
          "One piece of a side is missing. Bring this side to the front with `y`.",
          "An edge on the left? Only the front turns. A corner or an edge on the right? `F'` first, and `F` at the end.",
        ],
      },
      mixed: {
        title: "Practise: all five sides",
        text: [
          "15 pieces, side after side. Take your time. You can stop and come back, the Megaminx waits for you in your hand.",
        ],
      },
    },
  },
  minxUpper: {
    title: "5. The upper corners",
    steps: {
      goal: {
        title: "The goal",
        text: [
          "Now it looks more and more like a cube. Between two upper sides there is a corner below, and an edge above it. First come the 5 corners.",
          "From here on, only the top is free.",
        ],
      },
      right: {
        title: "The lower colour is on the right",
        text: [
          "The gap is in front on the right. Its corner has the colours of the front, of the right side, and of the lower side between them, here dark blue.",
          "Turn the top until the corner is above its gap. Dark blue is on the right? Then `R U R'`.",
        ],
        notes: [
          "`R` opens the gap.",
          "`U` brings the corner to it.",
          "`R'` closes it again.",
        ],
      },
      front: {
        title: "The lower colour is in front",
        text: ["Dark blue is in front? Then the mirror image: `F' U' F`."],
        notes: [
          "`F'` opens the gap.",
          "`U'` brings the corner to it.",
          "`F` closes it again.",
        ],
      },
      top: {
        title: "The lower colour is on top",
        text: [
          "Dark blue is on top? Then three moves turn the corner first, and it goes in as always.",
        ],
        notes: [
          "`R U2 R'`: now dark blue is not on top any more.",
          "`U'` brings the corner above its gap again.",
          "`R U R'`: in!",
        ],
      },
      practice: {
        title: "Practise: one corner",
        text: [
          "One of the 5 corners is missing. Bring its gap to the front on the right with `y`, and the corner above it with `U`.",
        ],
      },
      mixed: {
        title: "Practise: all five corners",
        text: [
          "All 5 of them. A corner is in a wrong gap? `R U R'` takes it out.",
        ],
      },
    },
  },
  minxRing: {
    title: "6. The upper edges",
    steps: {
      goal: {
        title: "The goal",
        text: [
          "5 more edges, just above the corners from before. This is exactly the middle layer of a cube.",
          "After that, only the top is left.",
        ],
      },
      front: {
        title: "It matches the front",
        text: [
          "Look for an edge on top without grey. Turn the top until the colour on its side matches the centre below it, and hold that side in front.",
          "The colour on top says where it goes. Here it is pink, so it goes to the right.",
        ],
        notes: [
          "`U`: away from its goal.",
          "`R U' R'`: the corner comes out, beside its edge.",
          "`U'`: back.",
          "`F' U F`: both go in together.",
        ],
      },
      top: {
        title: "It matches the right side",
        text: [
          "The mirror image: the edge matches the right side, and it goes to the left, to the front.",
        ],
        notes: [
          "`U'`: away from its goal.",
          "`F' U F`: the corner comes out, beside its edge.",
          "`U`: back.",
          "`R U' R'`: both go in together.",
        ],
      },
      practice: {
        title: "Practise: one edge",
        text: [
          "One edge is missing. It matches the front and goes to the right: `U R U' R' U' F' U F`. It matches the right side and goes to the front: `U' F' U F U R U' R'`.",
        ],
      },
      mixed: {
        title: "Practise: all the upper edges",
        text: [
          "All 5 edges. Every edge on top has grey? Then one is in a wrong gap. Do the moves for this gap once, and it comes out.",
        ],
      },
    },
  },
  minxTopStar: {
    title: "7. The grey star",
    steps: {
      goal: {
        title: "The goal",
        text: [
          "Only the last layer is left. First all 5 edges on top must show grey. That makes a grey star.",
          "They do not have to match at the sides yet. And do not look at the corners: they come later.",
          "There are always 0, 2 or 4 edges that are not grey on top.",
        ],
      },
      apart: {
        title: "Two wrong, a good one between",
        text: [
          "Two edges are not grey on top, and there is a good one between them. Hold one of the two in front, and the other at the back on the right.",
          "Then come the moves for the yellow cross of a cube: `F`, `R U R' U'`, `F'`.",
        ],
        notes: [
          "`F` opens.",
          "`R U R' U'` in the middle.",
          "`F'` closes. The star is there!",
        ],
      },
      beside: {
        title: "Two wrong, side by side",
        text: [
          "The two wrong ones are beside each other. Hold them in front and on the right.",
          "Now `U` comes first in the middle: `F`, `U R U' R'`, `F'`.",
        ],
        notes: [
          "`F` opens.",
          "`U R U' R'` in the middle.",
          "`F'` closes. The star is there!",
        ],
      },
      four: {
        title: "Four are wrong",
        text: [
          "Only one edge is grey on top. Do one of the two, and two more become good. Then look again: it is one of the cases that you know.",
        ],
        notes: [
          "The good one is on the left here. `F R U R' U' F'`: now three are good.",
          "The two wrong ones are beside each other. Hold them in front and on the right, and do `F U R U' R' F'`.",
        ],
      },
      practice: {
        title: "Practise: one algorithm",
        text: [
          "Which two edges are wrong? Is a good one between them, or are they side by side? Hold it right, and go.",
        ],
      },
      mixed: {
        title: "Practise: the grey star",
        text: [
          "Now with any case, also with four wrong ones. Sometimes it takes two algorithms.",
        ],
      },
    },
  },
  minxTopEdges: {
    title: "8. Match the grey edges",
    steps: {
      goal: {
        title: "The goal",
        text: [
          "All 5 grey edges are above the centre of their other colour. The star stays, only the places change.",
        ],
      },
      look: {
        title: "Which ones match?",
        text: [
          "Turn the top, and count how many edges match the centre below them. Stop where the most of them match.",
          "Here two match, and they are side by side: in front and on the left.",
        ],
      },
      once: {
        title: "Two side by side match",
        text: [
          "Hold the two that match in front and on the left. The three others change places: `R U R'`, `U`, `R U2' R'`.",
        ],
        notes: [
          "`R U R'`.",
          "`U`.",
          "`R U2' R'`. Careful: here the two turns of the top go back. All five match!",
        ],
      },
      twice: {
        title: "Not like that? Do it twice",
        text: [
          "Do two edges match that are not side by side, or fewer? Then do the algorithm from any side. After that, turn the top and look again.",
          "Two times are nearly always enough, and three times always.",
        ],
        notes: [
          "Once: now more of them fit together.",
          "Turn the Megaminx so that the pair is in front and on the left, and do it again.",
          "Turn the top until all of them match.",
        ],
      },
      practice: {
        title: "Practise: one algorithm",
        text: [
          "Two edges side by side match. Hold them in front and on the left, and do `R U R' U R U2' R'`.",
        ],
      },
      mixed: {
        title: "Practise: match all five",
        text: [
          "Turn the top and count first. You can do the algorithm as often as you need it.",
        ],
      },
    },
  },
  minxTopCorners: {
    title: "9. The last corners to their places",
    steps: {
      goal: {
        title: "The goal",
        text: [
          "Now each corner goes to its place, between the centres of its colours.",
          "It may still be twisted there. Only the three colours count, wherever they are.",
        ],
      },
      look: {
        title: "Which ones are in their places?",
        text: [
          "Look at each corner on top: are its colours the same as those of the three sides around it? Then it is in its place, also if it is twisted.",
          "Here the corner at the back and the one on the right are in their places. The three others are not.",
        ],
      },
      once: {
        title: "Three change places",
        text: [
          "Hold the two that are in their places at the back and on the right. Then do `U' R' U L`, `U' R U L'`.",
          "On a cube the moves are a little different. These are made for the Megaminx.",
        ],
        notes: [
          "`U' R' U L`: right, then left.",
          "`U' R U L'`: the same sides again, the other way. All five are in their places!",
        ],
      },
      again: {
        title: "Not yet? Once more",
        text: [
          "Sometimes the three go round the wrong way. Then do it a second time from the same side.",
          "None or only one is in its place? Do it from any side, and look again.",
        ],
        notes: ["Once: still wrong.", "Twice: all five are in their places."],
      },
      practice: {
        title: "Practise: one algorithm",
        text: [
          "Find the two corners side by side that are in their places. Hold them at the back and on the right, and do `U' R' U L U' R U L'`.",
        ],
      },
      mixed: {
        title: "Practise: all to their places",
        text: [
          "Look, hold it right, and do the algorithm until all five corners are in their places.",
        ],
      },
    },
  },
  minxTwist: {
    title: "10. Twist the last corners",
    steps: {
      goal: {
        title: "The goal",
        text: [
          "All the corners are in their places. Now each one must show grey on top. Then the Megaminx is solved!",
          "It works like at the end of a cube, with four moves again and again.",
        ],
      },
      four: {
        title: "Four moves",
        text: [
          "Hold a twisted corner in front on the right. Then do `R' DR' R DR`, until grey is on top.",
          "Here grey is on the right, so it takes two times. A lot below gets mixed up. That is fine for now.",
        ],
        notes: [
          "`R' DR' R DR`: once.",
          "`R' DR' R DR`: twice. Grey is on top!",
        ],
      },
      more: {
        title: "Grey is in front",
        text: ["If grey is in front, it takes four times."],
        notes: [
          "Once.",
          "Twice.",
          "Three times.",
          "Four times: grey is on top.",
        ],
      },
      next: {
        title: "The next corner",
        text: [
          "Now the most important rule: do not turn the whole Megaminx. Only turn the top, until the next twisted corner is in front on the right.",
          "Then do the same four moves again. When the last corner is right, everything below is right again too. Turn the top back, and you are done!",
        ],
        notes: [
          "The first corner: `R' DR' R DR`.",
          "And once more. Grey is on top.",
          "Only the top turns: `U'`.",
          "The second corner. Grey is in front, so it takes four times.",
          "Twice.",
          "Three times.",
          "Four times. Everything below is right again!",
          "Turn the top back: solved!",
        ],
      },
      practice: {
        title: "Practise: two or three corners",
        text: [
          "Begin with any twisted corner, in front on the right. Always finish all four moves, and only then turn the top.",
        ],
      },
      mixed: {
        title: "Practise: the last step",
        text: [
          "Now with any case. Got lost in the middle? The light bulb helps.",
        ],
      },
    },
  },
  minxSolve: {
    title: "Solve a whole Megaminx",
    steps: {
      full: {
        title: "Everything together",
        text: [
          "The star, the white corners, the lower edges, the five sides, the upper corners and edges, and then the grey side in four parts.",
          "That is about 300 moves, so take your time. You see below how far you are. Nobody is fast the first time!",
        ],
      },
    },
  },

  minxPairs: {
    title: "Two pieces at once",
    steps: {
      goal: {
        title: "The goal",
        text: [
          "Until now a corner and the edge beside it went in one after the other. From now on they go in together, as a pair. That saves about 100 moves.",
          "First at the white side: the corner and the edge above it. It is the same idea as the pairs of a cube (F2L), one floor lower.",
        ],
      },
      ready: {
        title: "A ready pair",
        text: [
          "The corner and its edge are side by side on the front, and their colours match. Together they are like one long piece.",
          "Open the gap, bring the pair there, and close it: `DR F' DR'`.",
        ],
        notes: ["`DR F' DR'`: both are in!"],
      },
      readyLeft: {
        title: "A ready pair on the other side",
        text: ["The mirror image: `DL' F DL`."],
        notes: ["`DL' F DL`: both are in!"],
      },
      join: {
        title: "Make a pair",
        text: [
          "Mostly the two are not together yet. Then open a side, and turn the front so that the edge comes beside its corner. Close it, and the pair is ready.",
          "Do not learn that by heart. Go slowly, and watch both pieces.",
        ],
        notes: [
          "`DR F2' DR'`: the edge comes beside its corner. Now they are a pair.",
          "`F2` brings the pair to its place.",
          "`DR F' DR'`: in!",
        ],
      },
      practice: {
        title: "Practise: a ready pair",
        text: [
          "The pair is ready, or needs one turn. Bring its gap below the front with `y`, and put it in.",
        ],
      },
      sides: {
        title: "The same at the five sides",
        text: [
          "The edge on the left goes in alone, as before. But the corner and the edge on the right go in as a pair.",
          "Turn the front away with `F'`, put the pair in as on a cube, and turn it back.",
        ],
        notes: [
          "`F'`: the gap comes up to the right.",
          "`R U' R'`: the pair goes in.",
          "`F`: everything back.",
        ],
      },
      upper: {
        title: "And in the upper row",
        text: [
          "Here only the top is free, as on a cube. All that you know about pairs of a cube works here without any change.",
        ],
        notes: ["`R U' R'`: both are in!"],
      },
      mixedSides: {
        title: "Practise: from the sides to the top",
        text: [
          "The lower half is done. Now the five sides, and then the upper row, with pairs wherever you can.",
        ],
      },
      mixed: {
        title: "Practise: pairs at the white side",
        text: [
          "The white star is done. Put in 5 pairs, one after the other. Look for the next pair while you put one in.",
        ],
      },
    },
  },
  minxFace: {
    title: "The top grey, part 1",
    steps: {
      idea: {
        title: "One algorithm for all corners",
        text: [
          "The grey star is there. Until now you twisted corner after corner at the very end. Now one algorithm turns all of them up at once.",
          "There are 16 cases. Do not learn them all at once: begin with the 5 short ones. They are Sune from the cube, and its brothers.",
          "The case is not here yet? Do any of the five, and one of them comes soon. Or use the four moves from before.",
        ],
      },
      ...pickFaces(["three1", "three2", "three3", "three4", "two1"]),
      practice: {
        title: "Practise: the five short ones",
        text: [
          "Look where the grey stickers of the corners are. Hold it right, and do the algorithm.",
        ],
      },
      mixed: {
        title: "Practise: any case",
        text: [
          "Any of the 16 cases can come. You know it? One algorithm. You do not? Do a short one, and look again.",
        ],
      },
    },
  },
  minxFaceMore: {
    title: "The top grey, part 2",
    steps: {
      ...pickFaces(["two2", "two3", "two4", "four1", "four2", "four3"]),
      practice: {
        title: "Practise: these six",
        text: [
          "These six cases, from any side. Hold it right, and do the algorithm.",
        ],
      },
    },
  },
  minxFaceLast: {
    title: "The top grey, part 3",
    steps: {
      ...pickFaces(["four4", "four5", "four6", "five1", "five2"]),
      practice: {
        title: "Practise: all 16",
        text: [
          "All 16 cases. The trainer in the tab “Practise” brings the ones back that you do not know well yet.",
        ],
      },
    },
  },
  minxLastCorners: {
    title: "The corners change places",
    steps: {
      goal: {
        title: "The goal",
        text: [
          "The whole top is grey. Now the corners go to their places, all at once, and stay grey.",
          "Look at each side: do the two corners there show the same colour? That is a pair. Nobody looks at the edges yet.",
        ],
      },
      short: {
        title: "Two pairs",
        text: [
          "Two sides have a pair. Hold these sides on the left and at the back on the right. Then do `R2 U2' R2' U' R2 U2' R2'`.",
          "It is only seven moves: two, two, two, one, two, two, two.",
        ],
        notes: [
          "All the corners match. Only turn the top at the end, if you have to.",
        ],
      },
      long: {
        title: "No pair",
        text: [
          "No side has a pair. Then look for two sides beside each other where the two colours are neighbours on the Megaminx. Hold them on the right and at the back on the right.",
          "There are no such sides? Then do it from any side, and look again.",
        ],
        notes: ["`R U2' R U2 R' U R U2 R' U2' R'`: all the corners match."],
      },
      practice: {
        title: "Practise: both cases",
        text: [
          "Count the pairs first. Two pairs: the short one. None: the long one.",
        ],
      },
      mixed: {
        title: "Practise: any case",
        text: [
          "Sometimes it takes two algorithms. Turn the top at the end, until the corners match the sides.",
        ],
      },
    },
  },
  minxLastEdges: {
    title: "The last edges",
    steps: {
      goal: {
        title: "The goal",
        text: [
          "Only the 5 edges on top are left. They change places, and nothing else moves.",
          "First look which edges match already: two, one, or none.",
        ],
      },
      one: {
        title: "Two match: front and left",
        text: [
          "Two edges beside each other match. Hold them in front and on the left. The edge on the right belongs at the back on the right.",
        ],
        notes: [
          "The three others change places. The last turn brings the corners back.",
        ],
      },
      two: {
        title: "Two match: both at the back",
        text: [
          "This is the way round for the other direction. Hold the two that match at the back, on the right and on the left. The front edge belongs on the left.",
        ],
        notes: ["The three in front change places: solved!"],
      },
      three: {
        title: "None matches, front goes back left",
        text: [
          "No edge matches. Hold it so that the front edge belongs at the back on the left, and the left one on the right.",
        ],
        notes: ["All five change places at once."],
      },
      four: {
        title: "None matches, front goes back right",
        text: [
          "No edge matches. Hold it so that the front edge belongs at the back on the right, and the right one in front.",
        ],
        notes: ["All five change places at once."],
      },
      twice: {
        title: "All other cases: twice",
        text: [
          "There are more cases than these four. Then do the first algorithm from any side. After that it is nearly always one that you know.",
        ],
        notes: [
          "Once: now two edges match.",
          "Hold them right, and do it once more: solved!",
        ],
      },
      practice: {
        title: "Practise: the four algorithms",
        text: ["How many edges match? Hold it right, and do the algorithm."],
      },
      mixed: {
        title: "Practise: any case",
        text: ["The very last step, as it comes. One or two algorithms."],
      },
    },
  },
  minxSolveFaster: {
    title: "Solve a Megaminx faster",
    steps: {
      full: {
        title: "Everything together",
        text: [
          "The star, pairs at the white side, the five sides, pairs in the upper row, the grey star, and then three algorithms.",
          "Your moves and your longest pause are shown below. Under 200 moves is very good. Look for the next pair while your hands still turn.",
        ],
      },
    },
  },
};

export const ownMinx = {
  sideTitle: (number, side) => `Side ${number} of 12: ${side}`,
  sides: {
    U: "Grey",
    F: "Light green",
    R: "Pink",
    C: "Cream",
    G: "Light blue",
    L: "Orange",
    H: "Dark blue",
    K: "Red",
    B: "Dark green",
    N: "Purple",
    J: "Yellow",
    D: "White",
  },
  colours: {
    F: "Dark green",
    B: "Dark blue",
    grey: "Grey",
    pink: "Pink",
    cream: "Cream",
    lightBlue: "Light blue",
    lightGreen: "Light green",
    purple: "Purple",
  },
  howToHold: {
    U: "The centre of each side is there already. Begin with the grey side: it faces you, and light green is below it.",
    F: "The light green side faces you, with grey on top.",
    R: "Turn the whole Megaminx to the left. The pink side faces you, and grey stays on top.",
    C: "To the left again. The cream side faces you, and grey stays on top.",
    G: "To the left again. The light blue side faces you, and grey stays on top.",
    L: "To the left again. The orange side faces you, and grey stays on top.",
    H: "Now the lower sides. The dark blue side faces you, with white at the bottom.",
    K: "Turn it to the left. The red side faces you, and white stays at the bottom.",
    B: "To the left again. The dark green side faces you, and white stays at the bottom.",
    N: "To the left again. The purple side faces you, and white stays at the bottom.",
    J: "To the left again. The yellow side faces you, and white stays at the bottom.",
    D: "At last the white side. It faces you, and dark green is below it.",
  },
  confirmClear: "Remove all the colours of this Megaminx?",
  solveNow: "Compare it with your Megaminx, and then solve it.",
  problems: {
    tooMany: (colour, count, needed) =>
      `${colour} is there ${count} times, but it must be ${needed} times. Compare each side with your Megaminx again.`,
    noSuchPiece:
      'The marked stickers have colours that are never together like this on one piece. Compare them with your Megaminx again. If a whole side is turned, tap "Turn this side". If the centres of yours are in other places than here, the app cannot solve it yet.',
    twice:
      "Two of the marked pieces have the same colours, but there is only one of each piece. Compare them with your Megaminx again.",
    flippedEdge:
      "All the pieces are there, but one edge is the wrong way round, and no turn can do that. Compare each side with your Megaminx again. If all is right, somebody has taken it apart. Take any edge out, turn it over, and put it back.",
    twistedCorner:
      "All the pieces are there, but one corner is twisted, and no turn can do that. Compare each side with your Megaminx again. If all is right, twist any corner by hand, and correct its colours here.",
    swappedPieces:
      "All the pieces are there, but two of them have changed places, and no turn can do that. Compare each side with your Megaminx again. If all is right, somebody has taken it apart and put it together in another way.",
  },
  finished:
    "This Megaminx is solved. To solve another one, change the colours.",
  check: {
    holdMiniAtStart:
      "Hold your Megaminx with grey on top, white below and light green in front, as at the start.",
    holdMini: "Hold your Megaminx the same way as this one.",
    look: "Compare all the sides that you see. The button beside the Megaminx shows the others.",
    lostTitle: "Then we start from your Megaminx",
    lostWithoutCentres:
      "That does not matter. Type in all the colours again, and the app finds the way from there.",
  },
};
