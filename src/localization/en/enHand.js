// The words of the fourth extra level, the 3x3 with one hand. They belong to en.js.
import { HAND_EDGES, HAND_LAST, HAND_TOP } from "../../solvers/oneHand.js";
import { topCases } from "./enWholeTop.js";

const edgeHolds = {
  frontToRight:
    "One side is finished: hold it at the back. The colour of the edge in front belongs on the right.",
  frontToLeft:
    "One side is finished: hold it at the back. The colour of the edge in front belongs on the left.",
  opposite: "No side is finished, and every edge belongs on the opposite side.",
  neighbours:
    "No side is finished, and every edge belongs next door. Hold the cube so that the edge in front belongs on the left.",
};

// The first four are held as in Level 4, and the others are not.
const topHolds = {
  edgesNear: topCases.edgesNear.hold,
  edgesOpposite: topCases.edgesOpposite.hold,
  noEdges: topCases.noEdges.hold,
  dotMiddle: topCases.dotMiddle.hold,
  pLeft:
    "Five yellow stickers make a P, three of them at the back. In front, the whole top row is yellow.",
  smallRight: topCases.smallRight.hold,
  lightningLeft:
    "A yellow line goes from the front to the back. The corners at the back on the left and in front on the right are yellow too. In front on the left, yellow faces left.",
  pBackLeft:
    "Five yellow stickers make a P: three in front, one on the left and the centre. The corners at the back show yellow on the left and right sides.",
  wLeft:
    "The yellow W has its L in front and on the left. It ends in the corners at the back on the left and in front on the right. In front on the left, yellow faces you.",
};

const lastHolds = {
  aBack:
    "One corner has a matching pair on both sides: hold it in front on the left. The side with two matching corners is at the back.",
  aRight:
    "One corner has a matching pair on both sides: hold it in front on the left. The side with two matching corners is on the right.",
  jLeft:
    "One side is finished: hold it on the left. The two matching stickers in front are on the left too.",
  rLeft:
    "One side has two matching corners: hold it on the left. The only pair is in front, and it touches that side.",
  nLeft: "Every side has a pair, always on the left. Hold any side in front.",
};

const SIDE = {
  front: "in front on the right",
  back: "at the back on the right",
};

export const makeHandExplanations = (nameColours, colours) => ({
  handPrepare: ({ piece, side, right, isTurned }) =>
    `${isTurned ? `Turn the whole cube, so that the ${colours[right]} side is on the right.` : `The ${colours[right]} side is on the right already.`} The place of the ${nameColours(piece)} pair is ${SIDE[side]} then, and \`R\` and \`U\` are enough. Move the two pieces until they are easy to put in.`,
  handInsert: ({ piece, side, right, insert }) =>
    `The ${colours[right]} side is on the right. \`${insert}\` puts the ${nameColours(piece)} pair in, ${SIDE[side]}.`,
  handEdges: ({ name }) => `${edgeHolds[name]} Do \`${HAND_EDGES[name]}\`.`,
  handTop: ({ name }) => `${topHolds[name]} Do \`${HAND_TOP[name]}\`.`,
  handLast: ({ name }) => `${lastHolds[name]} Do \`${HAND_LAST[name]}\`.`,
});

const teach = (algorithm, title, text, notes) => ({
  title,
  text: [`\`${algorithm}\``, ...text],
  notes,
});

export const handLessons = {
  oneHand: {
    title: "One hand on the cube",
    steps: {
      goal: {
        title: "A solve with one hand",
        text: [
          "Here one hand does everything: it holds the cube and turns it. Cubers call this One-Handed, or OH. It is an event of its own in competitions.",
          "You only need Level 2. The steps stay the same, but some moves change: turning the left side or the middle layer is hard for one hand. So we use algorithms with mostly `R` and `U`.",
          "Everything here is for the left hand. Then the top and the right side are free to turn. The right hand is allowed too, but then every move is a mirror image.",
        ],
      },
      hold: {
        title: "How to hold it",
        text: [
          "Take a real cube in your left hand, with white below. Put your thumb on the centre in front, and your middle finger on the centre at the back.",
          "The index finger is free for the top, and the ring finger for the right side. The little finger helps to hold the cube from below.",
          "Do not press hard. It is easier with a cube that turns lightly. This feels strange for everybody at first, so do only a few solves a day, and rest in between. Stop when your hand hurts.",
        ],
      },
      right: {
        title: "Two fingers, two moves",
        text: [
          "The ring finger turns the right side: it is at the back, on the lower right corner, and pulls that down. This is `R`.",
          "The index finger turns the top: it is at the back, on the upper left corner, and pulls that towards you. This is `U'`.",
          "Try both slowly on your own cube.",
        ],
        notes: ["The ring finger.", "The index finger."],
      },
      push: {
        title: "The way back",
        text: [
          "For `U`, the index finger is on the left side, on the upper corner at the back. It pushes that corner away from you.",
          "Now the finger is at the back already. It goes on and pulls the right side up: that is `R'`. So one finger makes both moves without a stop.",
        ],
        notes: ["The index finger pushes.", "The same finger pulls."],
      },
      double: {
        title: "Half a turn of the top",
        text: [
          "For `U2`, two fingers pull one after the other: first the index finger, then the middle finger. Both pull in the direction of `U'`, as half a turn ends in the same place both ways.",
          "Your cube may touch the table while you change your grip. That is allowed in competitions too.",
        ],
        notes: ["Half a turn."],
      },
      warmUp: {
        title: "Warm up with four moves",
        text: [
          "`R U R' U'`",
          "Take a solved cube, and make these four moves six times. Then it is solved again.",
          "Go slowly, and without your other hand. On the screen you learn the moves, but your fingers only learn on a real cube. Do this until it feels easy, and then go on.",
        ],
        notes: [
          "Once.",
          "Twice.",
          "Half of it is done.",
          "Four times.",
          "Five times.",
          "Six times, and all is solved.",
        ],
      },
    },
  },

  handPairs: {
    title: "The pairs with one hand",
    steps: {
      goal: {
        title: "Which side goes on the right?",
        text: [
          "Make the white cross as always, below. For the pairs you have used `R` and `F` until now. But `F` is slow with one hand. Hold the cube in the right way, and `R` and `U` are enough for every pair.",
          "Look at the edge on top. It has one colour on top and one on the side. The colour on the side belongs on the right: turn the whole cube until that centre is there.",
          "Here the edge is in front, and orange is on its side. The orange centre is on the right already, so you do not have to turn the cube.",
        ],
      },
      front: {
        title: "The place is in front",
        text: [
          "Orange is on the side of the edge, and the orange centre is on the right. The place of this pair is in front on the right.",
          "For this place, the three moves always start with `R` and end with `R'`.",
        ],
        notes: [
          "Bring the pair to the front.",
          "`R` opens the place, and `R'` closes it, as in Level 2.",
        ],
      },
      back: {
        title: "The place is at the back",
        text: [
          "Now green is on the side of the edge. So turn the whole cube with `y'`, and the green centre is on the right.",
          "The place of the pair is at the back on the right now. For this place it is the other way round: start with `R'` and end with `R`.",
          "You know this as `F' U F`. It is the same, only held in another way.",
        ],
        notes: [
          "The whole cube turns, and green goes to the right.",
          "`R'` opens the place at the back, and `R` closes it.",
        ],
      },
      flipped: {
        title: "The edge is in, but flipped",
        text: [
          "If the edge is not on top, you cannot use the rule yet. Here it is in its place, but flipped. Take it out first.",
          "Now it is on top, and green is on its side. So green goes to the right.",
        ],
        notes: [
          "The edge comes out.",
          "Green goes to the right.",
          "Both go in, at the back.",
        ],
      },
      practice: {
        title: "Practise",
        text: [
          "Find the edge on top. Bring the colour on its side to the right, with `y`, `y'` or `y2`. After that, use only `R` and `U`.",
          "Then bring the two pieces to a case that you know, as in Level 2.",
        ],
      },
      mixed: {
        title: "Practise: all four pairs",
        text: [
          "The cross is done. Put in all four pairs, with `R`, `U` and as few turns of the whole cube as you can.",
          "Do you see two edges on top? Take the one that already has the right colour on the right. Then the cube can stay as it is.",
        ],
      },
    },
  },

  handEdges: {
    title: "The last edges without the middle layer",
    steps: {
      goal: {
        title: "What you can keep",
        text: [
          "The yellow top and the last corners stay as in Level 2. Those algorithms have only `R`, `U`, `F` and a few others, and one hand can do them.",
          "But the last four edges used `M`, and for the middle layer you need your second hand. Here are the same four cases without it. They are a little longer, but only `R` and `U` turn.",
          "At first your hand may forget algorithms that you know well. That is normal. Do each one slowly a few times, and it comes back.",
        ],
      },
      frontToRight: teach(
        HAND_EDGES.frontToRight,
        "Three edges: front goes right",
        [
          "One side is finished: hold it at the back. The colour of the edge in front belongs on the right.",
        ],
        [
          "After `R`, first `U'` and then `U`.",
          "After `R`, first `U` and then `U'`.",
          "The end: `R' U' R2`.",
        ]
      ),
      frontToLeft: teach(
        HAND_EDGES.frontToLeft,
        "Three edges: front goes left",
        [
          "The finished side is at the back again, but the edge in front belongs on the left.",
          "It is the last algorithm backwards. So it starts with `R2`.",
        ],
        [
          "The start: `R2`.",
          "After `R'`, always `U'`.",
          "Then `U` once, and the end.",
        ]
      ),
      opposite: teach(
        HAND_EDGES.opposite,
        "Four edges: opposite sides",
        [
          "No side is finished, and the edge in front belongs at the back.",
          "You make the same five moves twice, with `U2` in between.",
        ],
        ["The five moves.", "The top: `U2`.", "The same five again."]
      ),
      neighbours: teach(
        HAND_EDGES.neighbours,
        "Four edges: neighbours",
        [
          "No side is finished, and every edge belongs next door. Hold the cube so that the edge in front belongs on the left.",
        ],
        [
          "After `R'` and `R`, always `U'`.",
          "`R U R U'`",
          "`R' U R U`",
          "`R2 U' R'`",
          "The top turns until everything matches.",
        ]
      ),
      practice: {
        title: "Practise",
        text: [
          "Is one side finished? Hold it at the back, and look where the edge in front belongs. If not, look where all of them belong.",
        ],
      },
      mixed: {
        title: "Practise: random cubes",
        text: ["The corners are done. Finish the cube without `M`!"],
      },
    },
  },

  handSolve: {
    title: "A whole solve with one hand",
    steps: {
      full: {
        title: "Solve with one hand",
        text: [
          "Here is a scrambled cube. Do it on the screen first, and then on your real cube with your left hand.",
          "Plan the white cross before the first move. In competitions you may use both hands while you look at the cube. From the first move on, it is only one.",
          "It will take much longer than with two hands. That is so for everybody. Do not try to be fast: turn slowly, and look for the next pair in the meantime.",
        ],
      },
    },
  },

  handMiddle: {
    title: "Top without the middle layer",
    steps: {
      trick: {
        title: "The middle layer with one hand",
        text: [
          "This lesson and the next one are for those who know Level 4. If you do not, stay with your two steps for the yellow top. They always work.",
          "Turn the two layers on the right together, with `r'`. Then turn only the right side back, with `R`. What is left is `M`: only the middle layer has moved.",
          "In the other direction, `r R'` is the same as `M'`.",
        ],
        notes: ["Two layers turn.", "Only one goes back."],
      },
      edgesNear: teach(
        HAND_TOP.edgesNear,
        topCases.edgesNear.title,
        [
          topHolds.edgesNear,
          "You know this from Level 4. Only `M` is written with two turns now.",
        ],
        ["`r U R' U'`", "`r' R` is `M`.", "`U R U' R'`"]
      ),
      edgesOpposite: teach(
        HAND_TOP.edgesOpposite,
        topCases.edgesOpposite.title,
        [topHolds.edgesOpposite, "Here the two turns in the middle are `M'`."],
        ["The four moves.", "`r R'` is `M'`.", "`U R U' r'`"]
      ),
      noEdges: teach(
        HAND_TOP.noEdges,
        topCases.noEdges.title,
        [topHolds.noEdges, "Two half turns make `M2`."],
        [
          "`r U R' U'`",
          "`r2 R2` is `M2`.",
          "`U R U' R'`",
          "The end: `U'`, and `r R'` for `M'`.",
        ]
      ),
      dotMiddle: teach(
        HAND_TOP.dotMiddle,
        topCases.dotMiddle.title,
        [
          topHolds.dotMiddle,
          "In the last part, `R'` comes twice. So you can do `R2` at once.",
        ],
        [
          "`r' R` is `M`, and then `U`.",
          "The four moves.",
          "`r R'` for `M'`, and then `R' F R F'`.",
        ]
      ),
      practice: {
        title: "Practise",
        text: [
          "Are all four corners yellow? Then it is one of the first three. If not, look for two yellow corners at the back.",
        ],
      },
    },
  },

  handLeft: {
    title: "Top without the left side",
    steps: {
      pLeft: teach(
        HAND_TOP.pLeft,
        "P: front side yellow",
        [
          "In Level 4, five cases turn the left side. With one hand it is under your palm, so here are others for them.",
          `Some of them are held in another way now. ${topHolds.pLeft}`,
        ],
        [
          "The right side opens.",
          "Four moves with the top and the front.",
          "The right side closes.",
        ]
      ),
      smallRight: teach(
        HAND_TOP.smallRight,
        topCases.smallRight.title,
        [topHolds.smallRight, "In the middle, `R' F R F'` comes twice."],
        ["The start.", "`R' F R F'`", "And again.", "The end: `U R`."]
      ),
      lightningLeft: teach(
        HAND_TOP.lightningLeft,
        "Lightning: yellow faces left",
        [topHolds.lightningLeft],
        ["The start.", "Four moves with the front and the top.", "The end."]
      ),
      pBackLeft: teach(
        HAND_TOP.pBackLeft,
        "P: bar in front",
        [topHolds.pBackLeft, "This is the last algorithm backwards."],
        [
          "The start.",
          "The four moves in the middle, backwards.",
          "The end: `R F'`.",
        ]
      ),
      wLeft: teach(
        HAND_TOP.wLeft,
        "W: yellow faces you",
        [topHolds.wLeft],
        [
          "It starts like the Sune: `R U R'`.",
          "`U2`, and then `F' U' F`.",
          "`U' R U' R'`",
        ]
      ),
      practice: {
        title: "Practise",
        text: [
          "Look at the shape first, and then at the yellow stickers on the sides. They tell you how to hold it.",
        ],
      },
      mixed: {
        title: "Practise: any case",
        text: [
          "Any of the 57 cases can come. All the others stay as in Level 4. If you forget one, use your two steps.",
        ],
      },
    },
  },

  handLast: {
    title: "The last pieces with one hand",
    steps: {
      aBack: teach(
        HAND_LAST.aBack,
        "A: matching corners at the back",
        [
          "This lesson is for those who know Level 3. Five of those algorithms turn the left side or the back. Here are others for them.",
          "Hold the good corner in front on the left. `x` tilts the whole cube backwards, and then you only need `R`, `U` and `D`.",
          "These are the moves from Level 3, only held in another way.",
        ],
        [
          "Tilt the cube: the front goes to the top.",
          "`R' U R' D2`",
          "`R U' R' D2`",
          "`R2`, and tilt it back.",
        ]
      ),
      aRight: teach(
        HAND_LAST.aRight,
        "A: matching corners on the right",
        [
          "The good corner is in front on the left again, but the two matching corners are on the right.",
          "This is the last algorithm backwards.",
        ],
        [
          "Tilt the cube.",
          "`R2 D2`",
          "`R U R' D2`",
          "`R U' R`, and tilt it back.",
        ]
      ),
      jLeft: teach(
        HAND_LAST.jLeft,
        "J: both on the left",
        [
          "In Level 3 you hold the finished side on the right for this J. Now hold it on the left. In front, the two matching stickers are on the left too.",
          "Tilt the cube here as well. `r` turns the two layers on the right.",
        ],
        ["Tilt the cube.", "`R2 F R F'`", "`R U2 r' U`", "`r U2`, and back."]
      ),
      rLeft: teach(
        HAND_LAST.rLeft,
        "R: the pair in front",
        [
          "One side has two matching corners. In Level 3 you hold it in front for this R. Now hold it on the left. The only pair is in front, and it touches that side.",
        ],
        ["`R U R' F'`", "`R U2 R' U2`", "`R' F R U`", "The end: `R U2 R'`."]
      ),
      nLeft: teach(
        HAND_LAST.nLeft,
        "N: every pair on the left",
        [
          "Every side has a pair, always on the left. Hold any side in front.",
          "This one is long, but it is rare. Learn it last. Until then, do the corners and the edges one after the other.",
        ],
        [
          "`R' U R U'`",
          "`R' F' U' F`",
          "`R U R' F`",
          "`R' F' R`",
          "The end: `U' R`.",
        ]
      ),
      practice: {
        title: "Practise",
        text: [
          "First find what matches: a finished side, a pair, or two matching corners. Then hold the cube as you have learned it here.",
        ],
      },
      mixed: {
        title: "Practise: any case",
        text: [
          "Any of the 21 cases can come. The others stay as in Level 3, and the four with only edges are from this level.",
        ],
      },
    },
  },
};

const pickTitles = (stageId, { steps }, names) =>
  Object.fromEntries(
    Object.keys(names)
      .filter((name) => steps[name])
      .map((name) => [`${stageId}/${name}`, steps[name].title])
  );

export const handCases = {
  ...pickTitles("handEdges", handLessons.handEdges, HAND_EDGES),
  ...pickTitles("handTop", handLessons.handMiddle, HAND_TOP),
  ...pickTitles("handTop", handLessons.handLeft, HAND_TOP),
  ...pickTitles("handLast", handLessons.handLast, HAND_LAST),
};

export const handGoals = {
  handEdges: "One hand: finish the cube without the middle layer.",
  handTop: "One hand: turn the whole top yellow with one algorithm.",
  handLast: "One hand: finish the cube with one algorithm.",
};
