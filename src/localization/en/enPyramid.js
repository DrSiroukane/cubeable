// The English words of the lessons about a pyramid, which belong to en.js.
import { getShownLetter } from "../../puzzles/pyramid/pyramidColours.js";
import { quiz as quizOfCube } from "./enQuestions.js";

const colours = { D: "yellow", F: "green", L: "red", R: "blue" };

const nameColours = (piece) =>
  [...piece].map((letter) => colours[getShownLetter(letter)]).join(" and ");

const KINDS = {
  4: "That is a tip: it sits at the very end of a corner.",
  3: "That is a centre: it has 3 stickers, just below a tip.",
  2: "That is an edge: it has 2 stickers.",
};

const sayKind = ({ count }) => KINDS[count];

const cornerQuestion = {
  ask: ({ letter }) => `Tap the corner that \`${letter}\` turns.`,
  right: ({ letter }) => `Right! \`${letter}\` turns that corner.`,
  wrong:
    "Not that one. `U` is on top (up), `L` on the left, `R` on the right, and `B` at the back.",
};

export const pyramidQuestions = {
  pyraTip: {
    ask: "Tap a tip.",
    right: "Right! A tip is the smallest piece, and it can turn alone.",
    wrong: sayKind,
  },
  pyraCentre: {
    ask: "Tap a centre.",
    right: "Right! A centre is just below a tip, and it has 3 stickers.",
    wrong: sayKind,
  },
  pyraEdge: {
    ask: "Tap an edge.",
    right: "Right! An edge has 2 stickers.",
    wrong: sayKind,
  },
  pyraFrontCorner: cornerQuestion,
  pyraFarCorner: cornerQuestion,
};

const PUT_EDGE = ({ piece }) =>
  `The gap is below in front, for the ${nameColours(piece)} edge. Turn the top until its ${colours[getShownLetter(piece.replace("D", ""))]} sticker faces you.`;

export const pyramidExplanations = {
  pyraTip: () =>
    "This tip does not match the centre below it. One turn is enough. Its small letter turns only the tip.",
  pyraCentre: () =>
    "The yellow sticker of this centre is not below yet. Turn its corner once.",
  pyraFromLeft: (note) =>
    `${PUT_EDGE(note)} The edge is on the left: \`R U' R'\`.`,
  pyraFromRight: (note) =>
    `${PUT_EDGE(note)} The edge is on the right: \`L' U L\`.`,
  pyraOut: ({ piece }) =>
    `The ${nameColours(piece)} edge is already below, but not the right way. Hold it in front and do \`R U' R'\`: it comes to the top.`,
  pyraMatch: () =>
    "Turn the top until the colours of the top centre match the sides below.",
  pyraCycle: () =>
    "No edge on top is in its final place. `R U R' U R U R'` moves all three round, and then they are.",
  pyraCycleTwice: () =>
    "No edge on top is in its final place. Do `R U R' U R U R'` and look again. This time it takes the moves twice.",
  pyraFlipTwo: () =>
    "Two edges are flipped. Hold them on the left and on the right of the front, with the finished edge at the back. Then do `R' L R L' U L' U' L`.",
  pyraRoundRight: () =>
    "In the upper row, no edge has the colour of the centre beside it, and both front edge stickers have the colour of the right side. All three edges cycle round: `R U R' U R U R'`.",
  pyraRoundLeft: () =>
    "In the upper row, no edge has the colour of the centre beside it, and both front edge stickers have the colour of the left side. All three edges cycle round: `R U' R' U' R U' R'`.",
  pyraMixedRight: () =>
    "On two sides, the right edge has the same colour as the centre beside it. Hold these two in front and on the right. Then do `R' L' U' L U R`.",
  pyraMixedLeft: () =>
    "On two sides, the left edge has the same colour as the centre beside it. Hold these two in front and on the left. Then do `L R U R' U' L'`.",
};

const quiz = {
  ...quizOfCube,
  text: [
    "Answer by tapping the pyramid. Drag it to look at the other sides. Take your time: a wrong answer does no harm.",
  ],
};

export const pyramidLessons = {
  pyraMeet: {
    title: "Meet the pyramid",
    steps: {
      shape: {
        title: "Four sides, four colours",
        text: [
          "This is the Pyraminx: a cousin of the cube with only 4 sides. Each side gets one colour: green, red, blue and yellow.",
          "It looks harder than a cube, but it is much easier. Many children learn it in one afternoon.",
          "Have a real one? Take it in your hand and compare.",
        ],
      },
      tips: {
        title: "The 4 tips",
        text: [
          "Now only the tips have their colours. Every corner ends in one.",
          "A tip turns alone and does not move anything else. So the tips are never a problem: one turn, and they are right.",
        ],
      },
      centres: {
        title: "The 4 centres",
        text: [
          "Just below each tip is a centre, with 3 stickers. It turns on the spot, but it never goes to another corner.",
          "So the centres show you which colours belong together there.",
        ],
      },
      edges: {
        title: "The 6 edges",
        text: [
          "Between the corners are the edges, with 2 stickers each. There are only 6.",
          "They are the only pieces that travel. Solving the pyramid means: bring 6 edges to their final places.",
        ],
      },
      hold: {
        title: "How to hold it",
        text: [
          "In these lessons yellow is always below, like the floor. Green is in front of you, red on the left and blue on the right.",
          "On some pyramids the colours are in other places. That changes nothing: choose one side to be below, and it takes the place of yellow.",
        ],
      },
      quiz,
    },
  },
  pyraMoves: {
    title: "Read the moves",
    steps: {
      letters: {
        title: "One letter for each corner",
        text: [
          "A letter turns a corner: its tip, its centre and the 3 edges around it.",
          "Look straight at the tip of that corner. The letter alone turns it clockwise, like the hands of a clock. With a `'` it turns the other way.",
        ],
        notes: [
          "`U` is the top corner (up). `U'` turns it back.",
          "`L` is the left corner. `L'` turns it back.",
          "`R` is the right corner. `R'` turns it back.",
          "`B` is the corner at the back. `B'` turns it back.",
        ],
      },
      three: {
        title: "Three times is all the way round",
        text: [
          "A corner has only 3 positions. After three turns the same way, everything is as it was.",
          "So two turns one way are the same as one turn the other way. That is why you never need more than one.",
        ],
        notes: ["Once.", "Twice: one turn is missing.", "Three times: solved."],
      },
      small: {
        title: "Small letters: only the tip",
        text: [
          "A small letter turns only the tip of that corner. Nothing else moves.",
        ],
        notes: [
          "`u` turns the top tip, and `u'` turns it back.",
          "`l` turns the left tip.",
          "`r` turns the right tip.",
          "Compare: the big `R` turns the whole corner.",
        ],
      },
      quiz,
      whole: {
        title: "Turn the whole pyramid",
        text: [
          "`y` turns the whole pyramid in your hands. Nothing gets mixed up: it only brings another side to the front, and yellow stays below.",
        ],
        notes: [
          "`y` turns the pyramid like `U`. Blue comes to the front.",
          "`y'` turns it back.",
        ],
      },
      practice: {
        title: "Your first turn",
        text: [
          "This pyramid is one move away from solved. Find the corner or the tip that does not match, and turn it.",
          "Swipe on it, or drag with the mouse: on a tip only the tip turns, and below it the whole corner. Or use the buttons.",
          "Turned the wrong way? Turn on in the same direction, and it is right.",
        ],
      },
    },
  },
  pyraTips: {
    title: "1. Tips and centres",
    steps: {
      goal: {
        title: "The goal",
        text: [
          "First the easy pieces. Every tip matches the centre below it, and the 3 lower centres show yellow at the bottom.",
          "Each of them needs one turn at most. The grey edges do not matter yet.",
        ],
      },
      tips: {
        title: "Turn the tips",
        text: [
          "Look at a tip and at the centre below it. On each side, both must have the same colour.",
          "If not, turn the tip once. If it still does not match, turn it once more.",
        ],
        notes: [
          "`u'`: the top tip matches.",
          "`l`: the left tip matches.",
          "`r`: the right tip matches.",
        ],
      },
      centres: {
        title: "Yellow to the bottom",
        text: [
          "Now the 3 corners below: left, right and back. Each centre there has one yellow sticker.",
          "Do you see that yellow on a side? Then turn the corner until it is at the bottom.",
          "The top centre has no yellow. We turn that one later.",
        ],
        notes: [
          "`L'` brings the yellow of the left centre to the bottom.",
          "`R` does it on the right.",
          "`B` does it at the back.",
        ],
      },
      practice: {
        title: "Practise",
        text: [
          "Turn the tips until they match, and the 3 lower centres until their yellow is at the bottom. Small letters turn only a tip.",
        ],
      },
      mixed: {
        title: "Practise: random pyramids",
        text: [
          "This pyramid is fully scrambled. Do the same: first the tips, then the 3 lower corners.",
        ],
      },
    },
  },
  pyraBottom: {
    title: "2. The yellow side",
    steps: {
      goal: {
        title: "The goal",
        text: [
          "You are looking from below. The whole yellow side is finished, and the colours around it match too.",
          "The centres are right already, so only 3 yellow edges are missing.",
        ],
      },
      find: {
        title: "Which edge goes there?",
        text: [
          "Look at the gap below in front. The centres on its left and on its right are green, so it needs the yellow and green edge.",
          "Here that edge is on top, on the left of the front. Its green sticker faces you, and its yellow one faces left.",
        ],
      },
      fromLeft: {
        title: "From the left: three moves",
        text: [
          "The green sticker faces you, and the edge is on the left. Then do `R U' R'`.",
        ],
        notes: [
          "`R` opens the gap: the right corner turns up.",
          "`U'` brings the edge to it.",
          "`R'` takes the edge down. Done!",
        ],
      },
      fromRight: {
        title: "From the right: the mirror image",
        text: [
          "The green sticker faces you, and the edge is on the right. Then do `L' U L`.",
        ],
        notes: [
          "`L'` opens the gap: the left corner turns up.",
          "`U` brings the edge to it.",
          "`L` takes the edge down. Done!",
        ],
      },
      turnFirst: {
        title: "Yellow faces you? Turn the top",
        text: [
          "It is the right edge, but its yellow sticker faces you. Or it is at the back, where you do not see it from the front.",
          "Turn the top until the green sticker faces you. That always works. Then the edge is on the left or on the right, and you know the moves.",
        ],
        notes: [
          "`U'` brings the edge to the right, and now green faces you.",
          "`L' U L`, as before.",
        ],
      },
      stuck: {
        title: "Already below, but wrong?",
        text: [
          "Sometimes a yellow edge is already below, but flipped or in the wrong place. Hold it in front and do `R U' R'`. That brings it to the top.",
          "Then put it in like any other edge.",
        ],
        notes: [
          "This edge is in its final place, but flipped. `R U' R'` takes it out.",
          "Turn the top until green faces you.",
          "The edge is on the right: `L' U L`.",
        ],
      },
      practice: {
        title: "Practise: one edge",
        text: [
          "One yellow edge is missing. Is the gap not in front? Turn the whole pyramid with `y`.",
          "Turn the top until the colour of the front faces you on that edge. On the left: `R U' R'`. On the right: `L' U L`.",
        ],
      },
      mixed: {
        title: "Practise: the whole yellow side",
        text: [
          "Tips and centres are done. Put in the 3 yellow edges, one after the other. Bring the next gap to the front with `y`.",
        ],
      },
    },
  },
  pyraPlaces: {
    title: "3. The last three edges",
    steps: {
      goal: {
        title: "The goal",
        text: [
          "Only 3 edges are left, all of them on top. Now each one goes to its final place: between the two sides that have its colours.",
          "An edge may still be flipped. We fix that in the last stage.",
        ],
      },
      match: {
        title: "First turn the top right",
        text: [
          "Look at the top centre. Turn the top until its colours match the sides below.",
          "Then look at the 3 edges. Either all of them are in their final places, or none of them.",
        ],
        notes: ["Now green is above green, red above red and blue above blue."],
      },
      once: {
        title: "Seven moves that go round",
        text: [
          "No edge is in its final place? Then do `R U R' U R U R'`. The 3 edges move round, and everything else stays.",
          "It does not matter which side is in front, as long as yellow is below.",
        ],
        notes: [
          "`R U R'`: the edges leave their places.",
          "`U` turns the top on.",
          "`R U R'` again. The 3 edges are in their final places.",
        ],
      },
      twice: {
        title: "Still not? Once more",
        text: [
          "The edges only move round in one direction. If they have to go the other way, do the same moves twice.",
          "You do not have to know it before: do them once and look again.",
        ],
        notes: [
          "Once: still no edge is in its final place.",
          "The second time: now all of them are.",
        ],
      },
      practice: {
        title: "Practise",
        text: [
          "Turn the top until its centre matches. Then do `R U R' U R U R'` once or twice.",
        ],
      },
      mixed: {
        title: "Practise: random pyramids",
        text: [
          "The yellow side is done. Bring the 3 last edges to their final places. Some of them may stay flipped.",
        ],
      },
    },
  },
  pyraFlip: {
    title: "4. Two flipped edges",
    steps: {
      goal: {
        title: "The goal",
        text: [
          "All the edges are in their final places. Now either the pyramid is solved, or exactly 2 edges are flipped. It is never only one.",
        ],
      },
      moves: {
        title: "Eight moves to flip both",
        text: [
          "Hold the two flipped edges on the left and on the right of the front. The finished edge is at the back.",
          "Then do `R' L R L' U L' U' L`.",
        ],
        notes: [
          "`R' L R L'`: right, left, right back, left back.",
          "`U L' U' L`: top, left, top back, left back. Solved!",
        ],
      },
      holding: {
        title: "Hold it the right way first",
        text: [
          "Here a finished edge is in front. Turn the whole pyramid until that edge is at the back.",
          "Then both flipped edges are in front of you, one on each side.",
        ],
        notes: [
          "`y` brings the finished edge to the back.",
          "Now the first four moves.",
          "And the last four. Solved!",
        ],
      },
      practice: {
        title: "Practise",
        text: [
          "Turn the pyramid with `y` until the finished edge is at the back. Then do `R' L R L' U L' U' L`.",
        ],
      },
      mixed: {
        title: "Practise: random pyramids",
        text: [
          "Every edge is in its final place, but 2 are flipped. Look from all sides first, and then finish the pyramid!",
        ],
      },
    },
  },
  pyraSolve: {
    title: "Your first whole solve",
    steps: {
      full: {
        title: "Solve the whole pyramid",
        text: [
          "You know every stage now. Here is a scrambled pyramid: solve it from start to finish.",
          "The list shows which stages are done. A tick can go away in the middle of a sequence and come back at the end.",
          "Have a real one? Scramble it, and do the same in your hands.",
        ],
      },
    },
  },
  pyraRound: {
    title: "Last edges: all three go round",
    steps: {
      idea: {
        title: "One look instead of two stages",
        text: [
          "Until now, the last three edges took two stages: first bring them to their final places, and then flip two of them.",
          "Now you look once, and one algorithm does both. There are only five cases, and you already know the moves for two of them.",
          "Cubers call this step L3E: the last 3 edges.",
        ],
      },
      look: {
        title: "Look at the upper row",
        text: [
          "Just below the top tip, every side has a row of three stickers: an edge, a centre and an edge. That is the upper row.",
          "When the top is turned right, this centre has the colour of its side. So you only ask: which edges have the same colour as the centre beside them?",
          "Here it is none of them, on no side.",
        ],
      },
      roundRight: {
        title: "None matches, the front looks like the right side",
        text: [
          "No edge matches its centre, and both edge stickers in front have the colour of the right side. Then the three edges only have to go round: `R U R' U R U R'`.",
          "You know these moves already. Any side can be in front, as all three look like this.",
        ],
        notes: [
          "`R U R'`: the edges leave their places.",
          "`U` turns the top on.",
          "`R U R'` again. Solved!",
        ],
      },
      roundLeft: {
        title: "None matches, the front looks like the left side",
        text: [
          "Now both edge stickers in front have the colour of the left side. The edges have to go round the other way: `R U' R' U' R U' R'`.",
          "Only the top turns the other way: like the right side means `U`, like the left side means `U'`. Before, you had to do the first algorithm twice here.",
        ],
        notes: [
          "`R U' R'`: the edges leave their places.",
          "`U'` turns the top on.",
          "`R U' R'` again. Solved!",
        ],
      },
      turnFirst: {
        title: "Always turn the top right first",
        text: [
          "Here the centre on top does not match the sides below yet. The upper row would fool you now.",
          "So first turn the top until its centre matches. Only then look at the edges.",
        ],
        notes: [
          "`U'`: the centre matches. Now you see that the front looks like the left side.",
          "So it is `R U' R' U' R U' R'`.",
        ],
      },
      practice: {
        title: "Practise: which way round?",
        text: [
          "Turn the top until its centre matches. Then look at the front.",
          "Like the right side: `R U R' U R U R'`. Like the left side: `R U' R' U' R U' R'`.",
        ],
      },
    },
  },
  pyraMixed: {
    title: "Last edges: round and flipped",
    steps: {
      own: {
        title: "Two sides with a match",
        text: [
          "Now the edges have to go round, and two of them are also flipped. The upper row shows it at once.",
          "Here two sides have an edge with the same colour as the centre beside it: green on the green side, and blue on the blue side. Both times it is the right edge.",
          "On the red side, no edge matches.",
        ],
      },
      mixedRight: {
        title: "Both on the right",
        text: [
          "Hold the two sides with a match in front and on the right. Then do `R' L' U' L U R`.",
          "`R'` opens, and `R` closes at the end. In between: `L' U' L U`.",
        ],
        notes: [
          "`R'`: the right corner opens the way.",
          "`L' U' L U`: left, top, left back, top back.",
          "`R` closes it again. Solved!",
        ],
      },
      mixedLeft: {
        title: "Both on the left: the mirror image",
        text: [
          "Now the matching edges are on the left. Hold these two sides in front and on the left. Then do `L R U R' U' L'`.",
          "Easy to remember: matches on the right begin with `R'`, and those on the left with `L`.",
        ],
        notes: [
          "`L`: the left corner opens the way.",
          "`R U R' U'`: right, top, right back, top back.",
          "`L'` closes it again. Solved!",
        ],
      },
      holding: {
        title: "Hold it the right way first",
        text: [
          "Here the front has no match. The two other sides have one, both on the right.",
          "Turn the whole pyramid until these two are in front and on the right. The side without a match is then on the left.",
        ],
        notes: [
          "`y` brings the green side to the left.",
          "Now it looks as before: `R' L' U' L U R`.",
        ],
      },
      practice: {
        title: "Practise: right or left?",
        text: [
          "Find the two sides with a match, and look from all sides.",
          "Matches on the right: hold them in front and on the right, `R' L' U' L U R`. Matches on the left: in front and on the left, `L R U R' U' L'`.",
        ],
      },
    },
  },
  pyraEdges: {
    title: "The last three edges in one go",
    steps: {
      flip: {
        title: "One on the left, one on the right",
        text: [
          "The fifth case is an old friend. Two sides have a match, but one is on the left and the other one on the right. Together they are a finished edge, so the two others are flipped.",
          "Hold the side without a match in front. Then do `R' L R L' U L' U' L`.",
        ],
        notes: [
          "`R' L R L'`: right, left, right back, left back.",
          "`U L' U' L`: top, left, top back, left back. Solved!",
        ],
      },
      decide: {
        title: "How to decide",
        text: [
          "First turn the top until its centre matches. Then look for matches in the upper row, on all sides.",
          "No match: all three go round. The front tells you which way.",
          "Two matches, both on the right: begin with `R'`. Both on the left: begin with `L`. One on each: flip two.",
          "Try it here. Which case is it? Two matches, both on the left.",
        ],
      },
      practice: {
        title: "Practise: all five",
        text: [
          "Turn the top right, count the matches, hold the pyramid for your algorithm, and solve it.",
          "Forgotten one? There is no shame in “Show me”.",
        ],
      },
      mixed: {
        title: "Practise: random pyramids",
        text: [
          "The yellow side is done. Finish the pyramid with one algorithm. The algorithm trainer has these cases with a timer.",
        ],
      },
    },
  },
  pyraSolveFaster: {
    title: "Your faster pyramid solve",
    steps: {
      start: {
        title: "Plan the start before you turn",
        text: [
          "You may look at the pyramid before you begin: at a competition, for 15 seconds. That is enough to plan all the tips and centres, as each needs one turn at most.",
          "Turn a corner and its tip together, without letting go. And if you can, already look for the first yellow edge.",
        ],
        notes: [
          "The right corner, and its tip with the same grip.",
          "The left corner, and its tip.",
          "The corner at the back. Its tip already matches.",
        ],
      },
      full: {
        title: "Solve the whole pyramid",
        text: [
          "Tips and centres, then the yellow side, and then one algorithm for the last three edges.",
          "Your moves and your longest pause are shown below. About 25 moves is very good.",
        ],
      },
    },
  },
};

// Typing in the colours of a real pyramid. The rest is the same as for a cube.
export const ownPyramid = {
  sideTitle: (number, side) => `Side ${number} of 4: ${side}`,
  howToHold: {
    F: "The centres are the pieces just below the tips. One of them has no yellow: hold that corner on top. Any side can be the front, but remember it.",
    R: "Turn the whole pyramid to the left, so that its right side faces you. The top stays on top.",
    L: "Turn it to the left again. The top stays on top.",
    D: "Go back to the front. Then tip the bottom towards you, so that one corner points down.",
  },
  confirmClear: "Remove all the colours of this pyramid?",
  solveNow: "Compare it with your pyramid, and then solve it.",
  problems: {
    tooMany: (colour, count, needed) =>
      `${colour} is there ${count} times, but it must be ${needed} times. Compare each side with your pyramid again.`,
    noSuchPiece:
      "The marked stickers have colours that are never together like this on one piece. Compare them with your pyramid again.",
    twice:
      "Two of the marked pieces have the same colours, but there is only one of each piece. Compare them with your pyramid again.",
    flippedEdge:
      "All the pieces are there, but one edge is the wrong way round, and no turn can do that. Compare the edges with your pyramid again. If they are right, somebody has taken the pyramid apart. Take out any edge, turn it round, and correct its colours here.",
    swappedPieces:
      "All the pieces are there, but two edges have changed places, and no turn can do that. Compare each side with your pyramid again. If all is right, somebody has taken the pyramid apart. Take out any two edges, swap them, and correct their colours here.",
  },
  finished: "This pyramid is solved. To solve another one, change the colours.",
  check: {
    title: "Does yours look like this?",
    holdMiniAtStart:
      "Hold your pyramid like this one. The corner on top is the one without yellow just below its tip. Then turn it until the front is the same.",
    holdMini: "Hold your pyramid the same way as this one.",
    look: "Compare all the sides that you see. The button beside the pyramid shows the others.",
    broken:
      "It looks scrambled now. That is normal here, and it comes back at the end. But yours must look the same.",
    different: "It looks different",
    endTitle: "Is yours solved too?",
    solved: "Yes, solved!",
    help: "Look at it again like this. Is it the same now? If you stopped in the middle, look at the last moves again.",
    nowSame: "Now it is the same",
    lostTitle: "Then we start from your pyramid",
    sides: {
      F: "Keep the same corner on top. Which colours do you see in front? Tap them in.",
      R: "That is not enough yet. Turn the whole pyramid to the left, and tap in the side that comes to the front.",
      L: "The last side. Turn the whole pyramid to the left again.",
    },
    slips: {
      same: () => "Your pyramid is right: it has the same colours as this one.",
    },
    smallLetter: "A small letter turns only the tip.",
    found:
      "This is how your pyramid must look now. Turn the whole pyramid until its front is like this one. Are all the sides the same?",
    lost: "It is not a single wrong move. That does not matter: type in all the colours again, and the app finds the way from there.",
  },
};
