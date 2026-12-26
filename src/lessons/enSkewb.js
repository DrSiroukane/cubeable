// The English words of the lessons about a Skewb, which belong to en.js.
import { quiz as quizOfCube } from "./enQuestions.js";

const KINDS = {
  3: "That is a corner: it has 3 stickers.",
  1: "That is a centre: it has only 1 sticker, the big square.",
};

const sayKind = ({ count }) => KINDS[count];

export const skewbQuestions = {
  skewbCorner: {
    ask: "Tap a corner.",
    right: "Right! A corner has 3 stickers, and there are 8 corners.",
    wrong: sayKind,
  },
  skewbCentre: {
    ask: "Tap a centre.",
    right: "Right! A centre is the big square in the middle of a side.",
    wrong: sayKind,
  },
  skewbTurns: {
    ask: ({ letter }) => `Tap the corner around which \`${letter}\` turns.`,
    right: ({ letter }) => `Right! \`${letter}\` turns around that corner.`,
    wrong:
      "Not that one. `R` is below on the right, `L` below on the left, and `U` on top at the back (up).",
  },
  skewbStays: {
    ask: "Tap the corner that never moves, whatever you turn.",
    right:
      "Right! It is the corner that points at you, between the front, the right side and the top.",
    wrong: "Not that one. Look for the corner that points at you.",
  },
};

export const skewbExplanations = {
  skewbFirst: () =>
    "Hold the white centre below. Then a white corner has to come beside it, also with white below. `U` or `U'` brings one down at the back.",
  skewbFromFront: () =>
    "The gap is below in front. The corner for it is on top at the left, and its white sticker is in front: `R U' R'`.",
  skewbFromRight: () =>
    "The gap is below in front. The corner for it is on top at the right, and its white sticker is on the right: `L' U L`.",
  skewbFromLeft: () =>
    "The gap is below in front. The corner for it is on top at the left, and its white sticker is on the left: `L' U' L`.",
  skewbFromBack: () =>
    "The gap is below in front. The corner for it is on top at the right, and its white sticker is at the back: `R U R'`.",
  skewbOut: () =>
    "This white corner cannot go in at once: it is in a gap already, or its white sticker is on top. Three moves change that, and then we look again.",
  skewbTurnCorners: () =>
    "Hold yellow in front. Turn the Skewb like a wheel, until you see yellow on top at the upper left and on the right at the lower right. Then do `L R' L' R`, `z2`, `R' L R L'`.",
  skewbTopCentre: () =>
    "Hold the yellow side in front and the yellow centre on top. `L R L' R'`, `z2`, `R L R' L'` brings it to the front.",
  skewbSideCentres: () =>
    "One of these centres is right: hold it at the back, with white and yellow left and right. The centre on top belongs in front. Then `L R L' R'`, `z2`, `R L R' L'` solves them all.",
  skewbNoneRight: () =>
    "None of the 4 side centres is right. Hold white and yellow left and right, and do `L R L' R'`, `z2`, `R L R' L'` once. Then one of them is right.",
};

const quiz = {
  ...quizOfCube,
  text: [
    "Answer by tapping the Skewb. Drag it to look at the other sides. Take your time: a wrong answer does no harm.",
  ],
};

const FOUR_TURN_FOUR =
  "Do you see it? Four moves, half a turn like a wheel, and the same four moves backwards.";

export const skewbLessons = {
  skewbMeet: {
    title: "Meet the Skewb",
    steps: {
      shape: {
        title: "A cube that turns askew",
        text: [
          "This is the Skewb. It has 6 colours like a cube, but it is cut in another way: askew, right through its middle.",
          "So it does not turn its sides. It turns around its corners, and that looks wild at first.",
          "It is easier than it looks: you only need a few short moves. Have a real one? Take it in your hand and compare.",
        ],
      },
      corners: {
        title: "The 8 corners",
        text: [
          "Now only the corners have their colours. There are 8 of them, with 3 stickers each.",
          "The colours of a corner always stay together. So they tell you where it belongs.",
        ],
      },
      centres: {
        title: "The 6 centres",
        text: [
          "The big squares are the centres. Each has only 1 sticker.",
          "Careful if you know the normal cube: there the centres never move. On a Skewb they travel from side to side.",
        ],
      },
      hold: {
        title: "How to hold it",
        text: [
          "Hold it so that a corner points at you. Then you see 3 sides: the top, the front on the left, and the right side.",
          "Here yellow is on top, green in front, and orange on the right. White is below, and we begin there.",
          "Yours has the colours in other places? That changes nothing: begin with white, and compare the colours of the pieces with each other.",
        ],
      },
      quiz,
    },
  },
  skewbMoves: {
    title: "Read the moves",
    steps: {
      letters: {
        title: "Four letters, four halves",
        text: [
          "Every move turns half of the Skewb around one corner. The other half stays in your hand, also the corner that points at you.",
          "Look straight at the corner of the move. The letter alone turns it clockwise, like the hands of a clock. With a `'` it turns the other way.",
          "These are the letters of competitions. They name corners here, and not sides.",
        ],
        notes: [
          "`R` turns around the corner below on the right. `R'` turns it back.",
          "`L` turns around the corner below on the left. `L'` turns it back.",
          "`U` turns around the corner on top at the back (up). `U'` turns it back.",
          "`B` turns around the corner below at the back. You hardly see it, and you rarely need it.",
        ],
      },
      three: {
        title: "Three times is all the way round",
        text: [
          "A half has only 3 positions. After three turns the same way, everything is as it was.",
          "So two turns one way are the same as one turn the other way.",
        ],
        notes: ["Once.", "Twice: one turn is missing.", "Three times: solved."],
      },
      quiz,
      whole: {
        title: "Turn the whole Skewb",
        text: [
          "The small letters `x`, `y` and `z` turn the whole Skewb in your hands. Nothing gets mixed up.",
          "The most important one is `z2`: half a turn like a wheel. The front stays in front, but upside down.",
        ],
        notes: [
          "`y` turns it on the table: the front goes to the left. `y'` turns it back.",
          "`x` tips it backwards: the front goes to the top. `x'` tips it back.",
          "`z` turns it like a wheel: the top goes to the right. `z'` turns it back.",
          "`z2` is twice `z`: what was on top is now below.",
        ],
      },
      practice: {
        title: "Your first turn",
        text: [
          "This Skewb is one move away from solved. Which half does not match? Turn it.",
          "Swipe over a side, or drag with the mouse. Or use the buttons.",
          "Turned the wrong way? Turn on in the same direction, and it is right.",
        ],
      },
    },
  },
  skewbStart: {
    title: "1. White centre and one corner",
    steps: {
      goal: {
        title: "The goal",
        text: [
          "We begin small: the white centre is below, and one white corner is beside it, also with white below.",
          "Any white corner is fine. The other 3 come in the next lesson.",
          "On a scrambled Skewb this is often done already. So look first: find the white centre, hold it below, and look at the 4 corners around it.",
        ],
      },
      fromLeft: {
        title: "Upper left, white in front",
        text: [
          "No white beside the white centre? Then look for a white corner on top.",
          "Here it is on top at the left, and its white sticker is in front. `U` brings it down, and the white centre stays where it is.",
        ],
        notes: ["`U`: the corner is below at the back now, with white below."],
      },
      fromRight: {
        title: "Upper right, white on the right",
        text: [
          "Now the corner is on top at the right, and its white sticker is on the right. `U'` brings it down.",
          "You see no corner like that? Turn the whole Skewb with `y` and look again. Still none? Do `U`, and then there is a new chance.",
        ],
        notes: ["`U'`: the corner is below at the back, with white below."],
      },
      mixed: {
        title: "Practise: random Skewbs",
        text: [
          "Hold the white centre below first, with `x` or `z`. Then bring any white corner beside it, with white below. The grey stickers do not matter yet.",
        ],
      },
    },
  },
  skewbLayer: {
    title: "2. The white side",
    steps: {
      goal: {
        title: "The goal",
        text: [
          "You are looking from below. The whole white side is finished, and the colours around it match too.",
          "One white corner is right already. So 3 are missing, and they all go in with the same idea.",
        ],
      },
      find: {
        title: "Which corner goes there?",
        text: [
          "Hold a gap below in front, where the corner points at you. The finished white corners beside it show the colours that it needs.",
          "Here the front must be green and the right side orange. So this gap needs the corner with white, green and orange.",
          "Find it: it is on top at the left, and its white sticker is in front.",
        ],
      },
      front: {
        title: "Upper left, white in front",
        text: [
          "The corner is on top at the left, and white is in front. Then do `R U' R'`.",
          "The finished white corners go away for a moment and come back.",
        ],
        notes: [
          "`R` opens the gap.",
          "`U'` brings the corner to it.",
          "`R'` closes it again. The corner is in!",
        ],
      },
      right: {
        title: "Upper right, white on the right",
        text: [
          "The mirror image: the corner is on top at the right, and white is on the right. Then do `L' U L`.",
        ],
        notes: [
          "`L'` opens the gap from the other side.",
          "`U` brings the corner to it.",
          "`L` closes it again.",
        ],
      },
      away: {
        title: "White looks away from you",
        text: [
          "Sometimes you do not see the white sticker, as it is on the left or at the back. The same moves help, but the other half opens the gap.",
        ],
        notes: [
          "On top at the left, with white on the left: `L' U' L`.",
          "`y2` brings the last gap to the front.",
          "On top at the right, with white at the back: `R U R'`.",
        ],
      },
      rule: {
        title: "One rule for all four",
        text: [
          "You do not have to learn four things. Ask two questions.",
          "Where is white? In front or at the back: open with `R` and close with `R'`. On the right or on the left: open with `L'` and close with `L`.",
          "Where is the corner? On top at the left: `U'` in the middle. On top at the right: `U` in the middle.",
          "Try it here: white is on the right, and the corner is on top at the right. So it is `L' U L`.",
        ],
      },
      stuck: {
        title: "In a gap, but wrong?",
        text: [
          "Sometimes the corner is below already, but twisted or in the wrong gap. Hold it in front. White in front: `R U' R'` takes it out. White on the right: `L' U L` does.",
          "Then put it in like any other corner.",
          "White on top? Do the same, by where the corner is: on the left `R U' R'`, on the right `L' U L`. Then look again.",
        ],
        notes: [
          "This corner is in its final place, but twisted, with white in front. `R U' R'` takes it out.",
          "Now it is on top at the right, with white on the right: `L' U L`.",
        ],
      },
      practice: {
        title: "Practise: one corner",
        text: [
          "One white corner is missing. Is the gap not in front? Turn the whole Skewb with `y`.",
          "White in front or at the back: `R` … `R'`. White on the right or on the left: `L'` … `L`. In the middle `U'` for a corner on the left, and `U` for one on the right.",
        ],
      },
      mixed: {
        title: "Practise: the whole white side",
        text: [
          "The white centre and one corner are done. Put in the 3 others, one after the other. Bring the next gap to the front with `y`.",
        ],
      },
    },
  },
  skewbCorners: {
    title: "3. The yellow corners",
    steps: {
      goal: {
        title: "The goal",
        text: [
          "Hold the Skewb in a new way now: yellow in front, and white at the back. The top and the bottom are other colours.",
          "Good news: the 4 yellow corners are in their final places already. Some are only twisted. When they are right, all of them show yellow in front.",
          "The yellow centre may still be somewhere else.",
        ],
      },
      look: {
        title: "Look for two yellow stickers",
        text: [
          "The twisted corners are always 2 opposite ones, or all 4.",
          "Turn the whole Skewb like a wheel with `z`, until you see this: the corner at the upper left has yellow on top, and the corner at the lower right has yellow on the right.",
        ],
      },
      turn: {
        title: "Four, wheel, four back",
        text: [
          "Yellow on top at the upper left, and on the right at the lower right? Then do `L R' L' R`, `z2`, `R' L R L'`.",
          FOUR_TURN_FOUR,
        ],
        notes: [
          "`L R' L' R`: a lot looks wrong now. That is fine.",
          "`z2`: half a turn like a wheel. Yellow stays in front.",
          "`R' L R L'`: the same four moves backwards. Both corners are right!",
        ],
      },
      twice: {
        title: "All four are twisted?",
        text: [
          "Then do it twice. Each time it solves 2 corners.",
          "In between, turn the Skewb like a wheel, until you see yellow on top and on the right again.",
        ],
        notes: [
          "`L R' L' R`: the first four.",
          "`z2`: like a wheel.",
          "`R' L R L'`: 2 corners are right.",
          "`z` brings the other 2 to the upper left and the lower right.",
          "`L R' L' R`: the same once more.",
          "`z2`: like a wheel.",
          "`R' L R L'`: all yellow corners are right.",
        ],
      },
      practice: {
        title: "Practise",
        text: [
          "First turn the Skewb like a wheel with `z`: yellow on top at the upper left, and on the right at the lower right.",
          "Then `L R' L' R`, `z2`, `R' L R L'`. Do all of it without a break.",
        ],
      },
      mixed: {
        title: "Practise: from the white side",
        text: [
          "The white side is done, and white is below. Bring yellow to the front with `x'`, and then solve the yellow corners.",
        ],
      },
    },
  },
  skewbTop: {
    title: "4. The yellow centre",
    steps: {
      goal: {
        title: "The goal",
        text: [
          "All corners are right. Only centres are left, the big squares.",
          "First the yellow one: it has to go between the yellow corners. Often it is there already, and then you skip this lesson.",
        ],
      },
      move: {
        title: "Yellow from the top to the front",
        text: [
          "Hold the yellow corners in front. Turn the Skewb like a wheel, until the yellow centre is on top.",
          "Then do `L R L' R'`, `z2`, `R L R' L'`. Again: four moves, a wheel, and the four moves backwards. Only the first ones are a little different.",
        ],
        notes: [
          "`L R L' R'`: left, right, left back, right back.",
          "`z2`: half a turn like a wheel.",
          "`R L R' L'`: right, left, right back, left back. The yellow centre is in front!",
        ],
      },
      practice: {
        title: "Practise",
        text: [
          "The yellow corners are in front. Bring the yellow centre to the top with `z`. Then `L R L' R'`, `z2`, `R L R' L'`.",
        ],
      },
      mixed: {
        title: "Practise: from another side",
        text: [
          "Here white can be below, as after the first lessons. Bring the yellow corners to the front with `x'`, and the yellow centre to the top with `z`.",
        ],
      },
    },
  },
  skewbSides: {
    title: "5. The last centres",
    steps: {
      goal: {
        title: "The goal",
        text: [
          "White and yellow are done. Of the last 4 centres, one is right, or none, or all of them.",
          "The moves are the same as in the last lesson. They only move 3 centres: the one on top goes to the front, the front one goes below, and the lower one goes to the top.",
        ],
      },
      look: {
        title: "How to hold it",
        text: [
          "Hold yellow on the right and white on the left. The other way round is fine too.",
          "Now roll the Skewb with `x`, until the centre that is right is at the back.",
          "Then look at the centre on top: does it have the colour of the corners in front?",
        ],
      },
      once: {
        title: "The top belongs in front",
        text: [
          "The centre on top has the colour of the front corners. Then do the moves that you know: `L R L' R'`, `z2`, `R L R' L'`.",
        ],
        notes: [
          "`L R L' R'`: the first four.",
          "`z2`: like a wheel.",
          "`R L R' L'`: the four moves backwards. Solved!",
        ],
      },
      holding: {
        title: "The top belongs below",
        text: [
          "The centre on top does not belong in front? Then it belongs below. Turn the Skewb upside down with `z2` first, and look again: now the one on top belongs in front.",
        ],
        notes: [
          "`z2`: now the centre on top belongs in front.",
          "`L R L' R'`: the first four.",
          "`z2`: like a wheel.",
          "`R L R' L'`: solved!",
        ],
      },
      none: {
        title: "None is right?",
        text: [
          "Then do the moves once, with any of the 4 centres on top. After that one centre is right, and you go on as before.",
        ],
        notes: [
          "`L R L' R'`: no centre was right, so just begin.",
          "`z2`: like a wheel.",
          "`R L R' L'`: now one centre is right. Here it is in front.",
          "`x2` brings it to the back.",
          "`L R L' R'`: the top belongs in front, so do it again.",
          "`z2`: like a wheel.",
          "`R L R' L'`: solved!",
        ],
      },
      practice: {
        title: "Practise",
        text: [
          "White and yellow are on the left and on the right. Roll the Skewb with `x`, until the right centre is at the back. Does the one on top belong in front? If not, `z2`.",
          "Then `L R L' R'`, `z2`, `R L R' L'`.",
        ],
      },
      mixed: {
        title: "Practise: from the start of this stage",
        text: [
          "White can be below here. Bring it to the left with `z`. Then find the centre that is right, or do the moves once if there is none.",
        ],
      },
    },
  },
  skewbSolve: {
    title: "Your first whole solve",
    steps: {
      full: {
        title: "Solve a whole Skewb",
        text: [
          "White centre and one corner, the white side, the yellow corners, the yellow centre, the last centres. You know it all!",
          "Take your time. The list shows how far you are.",
        ],
      },
    },
  },
};

export const ownSkewb = {
  howToHold: {
    F: "Hold it like a cube, with one side facing you. Any side can be the front, but remember it, and remember what is on top.",
    R: "Turn the whole Skewb to the left, so that its right side faces you. The top stays on top.",
    B: "Turn it to the left again. The top stays on top.",
    L: "Turn it to the left again. The top stays on top.",
    U: "Go back to the front. Then tip the top towards you.",
    D: "Go back to the front. Then tip the bottom towards you.",
  },
  confirmClear: "Remove all the colours of this Skewb?",
  solveNow: "Compare it with your Skewb, and then solve it.",
  problems: {
    tooMany: (colour, count, needed) =>
      `${colour} is there ${count} times, but it must be ${needed} times. Compare each side with your Skewb again.`,
    noSuchPiece:
      'The marked stickers have colours that are never together like this on one corner. Compare them with your Skewb again. If a whole side is turned, tap "Turn this side".',
    twice:
      "Two of the marked pieces have the same colours, but there is only one of each piece. Compare them with your Skewb again.",
    otherColours:
      "On your Skewb, other colours are opposite each other than on the usual one. The app only knows the usual one yet: yellow opposite white, green opposite blue, orange opposite red. If yours is like that, compare each side with it again.",
    twistedCorner:
      "All the pieces are there, but one of the marked corners is twisted, and no turn can do that. Compare them with your Skewb again. If they are right, somebody has twisted a corner by hand. Twist any of the marked ones, and correct its colours here. If it still does not fit, twist it once more.",
    swappedPieces:
      "All the pieces are there, but some of them have changed places, and no turn can do that. Compare each side with your Skewb again. If all is right, somebody has taken it apart and put it together in another way.",
  },
  finished: "This Skewb is solved. To solve another one, change the colours.",
  check: {
    holdMiniAtStart:
      "Hold your Skewb with the side that you chose in front, as at the start. The label shows which one is the front.",
    holdMini: "Hold your Skewb the same way as this one.",
    look: "Compare all the sides that you see. The button beside the Skewb shows the others.",
    lostTitle: "Then we start from your Skewb",
    lostWithoutCentres:
      "That does not matter. Type in all the colours again, and the app finds the way from there.",
  },
};
