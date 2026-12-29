// The English words of the lessons about a Square-1, which belong to en.js.
import { quiz as quizOfCube } from "./enQuestions.js";

const sayKind = ({ count, tapped }) => {
  if (!/[UD]/.test(tapped)) return "That is a part of the middle layer.";
  return count === 3
    ? "That is a corner: it is wide and has 3 stickers."
    : "That is an edge: it is narrow and has 2 stickers.";
};

export const square1Questions = {
  sq1Corner: {
    ask: "Tap a corner.",
    right: "Right! A corner is wide and has 3 stickers. There are 8 of them.",
    wrong: sayKind,
  },
  sq1Edge: {
    ask: "Tap an edge.",
    right: "Right! An edge is narrow and has 2 stickers. There are 8 of them.",
    wrong: sayKind,
  },
  sq1Turns: {
    ask: "Tap a piece that `/` turns.",
    right: "Right! `/` turns everything on the right of the cut.",
    wrong:
      "Not that one. It is on the left of the cut, and stays in your hand.",
  },
  sq1Stays: {
    ask: "Tap a piece that stays where it is with `/`.",
    right: "Right! Everything on the left of the cut stays in your hand.",
    wrong:
      "Not that one. It is on the right of the cut, and `/` turns it over.",
  },
};

const IN_ROW = {
  1: "The row of corners below is still short, but it grows with the next moves.",
  2: "Now 2 corners are next to each other below.",
  3: "Now 3 corners are next to each other below.",
};

const BETWEEN = {
  0: "The 2 corners below are next to each other. Hold them at the back, with the cut between them.",
  1: "There is 1 edge between the 2 corners below. Hold them on the right, with the first corner in front, right beside the cut.",
  2: "There are 2 edges between the 2 corners below. Hold them at the back, with the cut in the middle between them.",
  3: "There are 3 edges between the 2 corners below. Hold one corner in front, on the right of the cut, and the other one on the left at the back.",
  4: "There are 4 edges between the 2 corners below. Hold one corner on the left and one on the right.",
};

export const square1Explanations = {
  sq1FindThree: () =>
    "Nowhere are 3 corners next to each other yet. So turn the layers a little and do `/`, until 3 of them meet.",
  sq1ThreeLeft: () =>
    "These 3 corners are next to each other on top. Turn them to the left of the cut, where `/` cannot reach them.",
  sq1ThreeUp: () =>
    "These 3 corners are next to each other below. Hold them on the right, bring them up with `/`, and then to the left with `(6,0)`.",
  sq1LongerRow: ({ count }) =>
    `Leave the upper layer as it is, and turn only the lower one before \`/\`. ${IN_ROW[count]}`,
  sq1LastThree: () =>
    "There are 3 corners next to each other below. Hold them on the right, and `/` brings them up: a star!",
  sq1BetweenCorners: ({ count, moves }) =>
    `${BETWEEN[count]} Then the cube comes back with \`${moves}\`.`,
  sq1OneCornerUp: () =>
    "Only 1 white corner is on top. Hold 2 yellow ones on top at the right, and a white one with the yellow one below at the right. After `/`, 2 white ones are up.",
  sq1AllCornersUp: () =>
    "All 4 white corners are on top. So `/`, `(6,6)` and `/` once more brings all of them down.",
  sq1TwoCorners: () =>
    "2 white corners are next to each other on top, and 2 yellow ones below. Hold both pairs on the right, and `/` swaps them. `(-1,0)` makes the cube straight again.",
  sq1OtherCorners: () =>
    "The white corners are not 2 and 2 beside each other yet. One `/` changes that. The small turn of the upper layer stays until all of them are down.",
  sq1TwoEdges: () =>
    "2 white edges are across from each other on top, and 2 yellow ones below. Hold them in front and at the back. Then `(1,0)`, `/`, `(-1,-1)`, `/` and `(0,1)` swaps them.",
  sq1AcrossFirst: () =>
    "It is not two and two yet. Do `(1,0) / (-1,-1) / (0,1)` all the same: it changes the edges in front and at the back of both layers. After that, only one white edge is left on top.",
  sq1TwoNeighbours: () =>
    "Two white edges are next to each other on top, and two yellow ones below. Hold the white ones in front and on the left, and the yellow ones in front and on the right. `(1,0) / (3,0) / (-1,-1) / (-3,0) / (0,1)` swaps all of them.",
  sq1OneEdge: () =>
    "Hold a white edge on top at the right, and a yellow edge below in front. `(0,-1) / (1,-2) / (0,3)`, then `/`, and the same backwards: they have changed places.",
  sq1UpperCorners: ({ moves }) =>
    `On top, the 2 corners at the back are a pair: they have the same colour at the back. The 2 in front change places with \`${moves}\`.`,
  sq1LowerCorners: ({ moves }) =>
    `Below, the 2 corners at the back are a pair: they have the same colour at the back. The 2 in front change places with \`${moves}\`.`,
  sq1NoPair: ({ moves }) =>
    `No 2 neighbours are a pair in this layer. Do \`${moves}\` once from any side, and then there is one.`,
  sq1BothPairs: ({ moves }) =>
    `Both layers have one pair. Hold both pairs at the back. Then \`${moves}\` swaps the two corners in front, on top and below.`,
  sq1NoPairs: ({ moves }) =>
    `No layer has a pair. So it does not matter how you hold it: \`${moves}\` brings all the corners to their final places.`,
  sq1NoneOnTop: ({ moves }) =>
    `There is no pair on top, and one pair below. Hold the pair on the left. Then \`${moves}\`: only the upper layer turns.`,
  sq1NoneBelow: ({ moves }) =>
    `There is one pair on top, and none below. Hold the pair on the left. Then \`${moves}\`: only the lower layer turns.`,
  sq1PairsTwice: ({ moves }) =>
    `One layer is done, and the other one has no pair. This takes two algorithms. Do \`${moves}\` from any side. Then both layers have one pair, and the same moves finish them.`,
  sq1SwapOpposite: () =>
    "The edges in front and at the back change places, on top and below: `(1,0) / (5,-1) / (-5,1) / (5,0)`.",
  sq1ThreeEdges: () =>
    "Three edges change places, on top and below. The ones on the left stay where they are: `(1,0) / (5,-1) / (-3,0) / (1,1) / (-3,0) / (5,0)`.",
  sq1SwapEdges: () =>
    "The edges in front and on the right change places, on top and below: `(1,-3) / (0,3) / (-1,-1) / (1,-2) / (-1,3)`.",
  sq1LastPair: () =>
    "Only 2 neighbours on top are left. Cubers call this parity. Hold them in front and on the right, and follow the long algorithm.",
  sq1Match: () =>
    "All edges are beside their corners. Now turn the layers, until they match the middle one.",
  sq1FixMiddle: () =>
    "Only the middle layer is not straight. Do `/` and `(6,0)` three times.",
};

const quiz = {
  ...quizOfCube,
  text: [
    "Answer by tapping the Square-1. Drag it to look at the other sides. Take your time: a wrong answer does no harm.",
  ],
};

const SAME_END = "`/ (-4,1)`: only 1 step is left.";
const LAST_QUARTER = "`/ (3,0) /`: a cube!";

export const square1Lessons = {
  sq1Meet: {
    title: "Meet the Square-1",
    steps: {
      shape: {
        title: "A cube that loses its shape",
        text: [
          "This is the Square-1. Say it like “square one”. It has a thick layer on top, a thin one in the middle, and a thick one below.",
          "After a few moves it is no cube any more. That looks wild, but it is the fun of it: you bring the shape back first, and then the colours.",
          "It is easier than it looks. Have a real one? Take it in your hand and compare.",
        ],
      },
      corners: {
        title: "The 8 corners",
        text: [
          "Now only the corners have their colours. There are 8 of them, with 3 stickers each.",
          "A corner is wide: it needs as much room as 2 edges.",
        ],
      },
      edges: {
        title: "The 8 edges",
        text: [
          "These are the edges. There are 8 of them too, with 2 stickers each.",
          "An edge is a narrow wedge. Corners and edges can go from one layer to the other, and also change their places with each other. That is why the shape changes.",
        ],
      },
      middle: {
        title: "The middle layer",
        text: [
          "The thin layer in the middle has only 2 halves. There is no white and no yellow on them.",
          "The left half always stays in your hand. The right half turns over with every `/`, the most important move.",
        ],
      },
      hold: {
        title: "How to hold it",
        text: [
          "Hold it with yellow on top. Then look at the front of the middle layer: there is a small part and a big one. The small part belongs on the left.",
          "Here red is in front, green on the right and blue on the left.",
          "Good news: from now on you never turn the whole puzzle in your hand. Only the layers turn.",
          "Yours has the colours in other places? That changes nothing: take white below, and compare the colours of the pieces with each other.",
        ],
      },
      picture: {
        title: "Both layers at once",
        text: [
          "Nobody can see the top and the bottom at the same time. So from now on there is a flat picture beside the puzzle.",
          "The yellow one is the upper layer, as you see it from above. The white one is the lower layer, as you see it when you tip the puzzle backwards. The small bar shows the middle layer, always at the front.",
          "The dashed line is the cut, from the front to the back. Everything on the right of it turns with `/`.",
        ],
      },
      quiz,
    },
  },
  sq1Moves: {
    title: "Read the moves",
    steps: {
      slash: {
        title: "The slash",
        text: [
          "`/` turns the right half over, all three layers of it. What was on top is below now, and what was below is on top.",
          "It is always half a turn, so it does not matter which way you turn it. We say “slash”, like the sign.",
        ],
        notes: [
          "`/`: the right half goes over. The shape is gone!",
          "`/` once more, and it is back.",
        ],
      },
      top: {
        title: "Turn the upper layer",
        text: [
          "The layers turn by numbers. They stand in brackets, and the first one is for the upper layer.",
          "All the way round is 12. So 3 is a quarter turn, and 6 is half a turn.",
          "Look at the layer from above: without a sign it turns clockwise, like the hands of a clock. With a minus it turns the other way.",
        ],
        notes: [
          "`(3,0)`: a quarter turn. The front goes to the left.",
          "`(-3,0)`: back again.",
        ],
      },
      bottom: {
        title: "Turn the lower layer",
        text: [
          "The second number is for the lower layer.",
          "Here too it is clockwise when looking straight at it, so from below. From your side, the front goes to the right.",
          "Remember it by the front: a plain number moves it to the left on top, and to the right below.",
        ],
        notes: [
          "`(0,3)`: a quarter turn. The front goes to the right.",
          "`(0,-3)`: back again.",
        ],
      },
      sizes: {
        title: "How far is 1?",
        text: [
          "1 is as far as an edge is wide, and 2 as far as a corner is wide. An edge and a corner together are 3, a quarter turn.",
          "You do not have to count much: turn until the pieces are where you want them, and until the cut is free.",
        ],
        notes: [
          "`(1,0)`: 1 edge further.",
          "`(2,0)`: 1 corner further. Together that is a quarter turn.",
          "`(-3,0)`: back again.",
        ],
      },
      both: {
        title: "Both layers",
        text: [
          "With two numbers, both layers turn before the next `/`. Turn them one after the other, in any order.",
        ],
        notes: [
          "`(3,-3)`: the upper one clockwise, the lower one the other way.",
          "`(-3,3)`: both back again.",
        ],
      },
      blocked: {
        title: "A corner in the way",
        text: [
          "`/` only works if no corner lies across the cut, neither in front nor at the back, neither on top nor below.",
          "On a real one you feel it: it does not move. Never use force, turn a layer a little further.",
        ],
        notes: [
          "`(2,0)`: look at the front. A corner lies across the cut, so `/` is blocked.",
          "`(1,0)`: 1 further, and the cut is free.",
          "`/` works again.",
          "`/` and `(-3,0)`: back again.",
        ],
      },
      quiz,
      practice: {
        title: "Your first moves",
        text: [
          "This Square-1 is 1 or 2 moves away from solved. Which layer does not match? Is the shape gone? Then it needs `/` first or last.",
          "Swipe over a layer or drag with the mouse, or use the keys. Swipe up or down on the right side for `/`.",
          "A layer always turns to the next place where `/` works. So a quarter turn can take 2 swipes.",
        ],
      },
    },
  },
  sq1Star: {
    title: "1. The star",
    steps: {
      goal: {
        title: "The goal",
        text: [
          "Forget the colours for now: only the shape counts.",
          "We bring 6 corners into the upper layer. They fill it completely, and it looks like a star. All 8 edges are below then, with the last 2 corners.",
          "Why a star? From every star the way to the cube is short, and there are only 5 different ways. So a wild shape becomes easy.",
        ],
      },
      three: {
        title: "3 corners in a row",
        text: [
          "Look for 3 corners next to each other, with no edge between them. Look on top and below. Mostly there are some.",
          "They are on top? Turn the upper layer, until they are on the left of the cut. There `/` cannot reach them any more.",
          "There are none? Turn the layers a little and do `/`, until 3 of them meet.",
        ],
        notes: [
          "`(2,0)`: the 3 corners are on the left of the cut now, and safe.",
        ],
      },
      below: {
        title: "They are below?",
        text: [
          "The 3 corners are in the lower layer? Hold them on the right of the cut, and bring them up with `/`.",
          "Then half a turn of the upper layer brings them to the left.",
        ],
        notes: [
          "`/`: 3 corners come up, on the right.",
          "`(6,0)`: now they are on the left, and safe.",
        ],
      },
      last: {
        title: "The last three",
        text: [
          "On top 3 corners are on the left now. From here on, do not turn the upper layer any more.",
          "Are 3 corners next to each other below, too? Turn the lower layer until they are on the right of the cut. Then `/` brings them up.",
        ],
        notes: [
          "`(0,-4)`: the 3 corners are on the right.",
          "`/`: 6 corners are on top. A star!",
        ],
      },
      longer: {
        title: "Make the row longer",
        text: [
          "Below no 3 corners are next to each other yet? Then turn only the lower layer and do `/`, again and again. Each time the row gets longer.",
          "What is on top at the right comes down with `/`: from the back to the front, and from the front to the back. So hold a corner below on the left of the cut, where another one comes down beside it.",
          "It does not work at once? No harm done: the 3 corners on top at the left stay, so just go on.",
        ],
        notes: [
          "`(0,1)` and `/`: 2 corners are next to each other below.",
          "`(0,-4)` and `/`: now there are 3.",
          "`(0,-4)` and `/`: the last three go up. A star!",
        ],
      },
      practice: {
        title: "Practise: up to 3 slashes",
        text: [
          "3 corners are on the left on top already. So turn only the lower layer and do `/`.",
          "3 next to each other below? Hold them on the right: `/` finishes the star. If not, make the row longer first.",
        ],
      },
      mixed: {
        title: "Practise: any shape",
        text: [
          "Now it is really scrambled. First 3 corners in a row to the left on top, then the other 3 from below.",
        ],
      },
    },
  },
  sq1Shape: {
    title: "2. The shape of a cube",
    steps: {
      goal: {
        title: "The goal",
        text: [
          "Both layers are square again, and it is a cube. The colours are still scrambled, and that is fine.",
          "From the star there are only 5 cases. The lower layer tells you which one it is.",
        ],
      },
      count: {
        title: "Count the edges",
        text: [
          "Look at the lower layer: 2 corners are left there, between 8 edges.",
          "Count the edges between these 2 corners, on the shorter way round: 0, 1, 2, 3 or 4. Here there are 2.",
          "Each number has its own short algorithm: moves that always do the same. You do not have to know them by heart. Come back here, or print the cheat sheet.",
        ],
      },
      two: {
        title: "2 edges between them",
        text: [
          "Hold both corners at the back, with the cut in the middle between them. The upper layer only has to leave the cut free.",
          "Then do `/ (4,2) / (-4,1) / (3,0) /`.",
        ],
        notes: [
          "`(0,3)`: both corners are at the back.",
          "`/ (4,2)`: the first step.",
          SAME_END,
          LAST_QUARTER,
        ],
      },
      four: {
        title: "4 edges between them",
        text: [
          "The corners are across from each other. Hold one on the left and one on the right, with 4 edges in front.",
          "Then do `/ (2,2) / (-1,0) / (-3,-3) /`.",
        ],
        notes: [
          "`(0,-3)`: one corner is on the left and one on the right.",
          "`/ (2,2)`: both layers turn 2.",
          "`/ (-1,0)`: only the upper one, 1 back.",
          "`/ (-3,-3) /`: a cube!",
        ],
      },
      none: {
        title: "No edge between them",
        text: [
          "The 2 corners are next to each other. Hold them at the back, with the cut between them.",
          "Then do `/ (4,2) / (-1,-2) / (-3,-3) /`.",
        ],
        notes: [
          "`(0,3)`: the 2 corners are at the back, and the cut is between them.",
          "`/ (4,2)`: it begins like with 2 edges.",
          "`/ (-1,-2)`: back a little.",
          "`/ (-3,-3) /`: it ends like with 4 edges. A cube!",
        ],
      },
      one: {
        title: "1 edge between them",
        text: [
          "Hold both corners on the right half: the first one in front, right beside the cut, then the edge, then the other corner.",
          "Then do `/ (0,2) / (0,3) / (4,0) / (-4,1) / (3,0) /`. The end is the one that you know from 2 edges.",
        ],
        notes: [
          "`(0,-3)`: the first corner is in front, on the right of the cut.",
          "`/ (0,2)`: only the lower layer turns.",
          "`/ (0,3)`: the lower layer again.",
          "`/ (4,0)`: now the upper one.",
          SAME_END,
          LAST_QUARTER,
        ],
      },
      three: {
        title: "3 edges between them",
        text: [
          "Again hold one corner in front, right beside the cut on the right. The other one is on the left at the back this time, with 3 edges between them.",
          "Then do `/ (0,2) / (0,-3) / (4,0) / (-4,1) / (3,0) /`. Only one sign is different from the case with 1 edge.",
        ],
        notes: [
          "`(0,3)`: one corner is in front, on the right of the cut.",
          "`/ (0,2)`: only the lower layer turns.",
          "`/ (0,-3)`: here is the minus.",
          "`/ (4,0)`: now the upper one.",
          SAME_END,
          LAST_QUARTER,
        ],
      },
      practice: {
        title: "Practise: star to cube",
        text: [
          "Count the edges between the 2 corners below. Then hold them right, and do the moves.",
          "0: `/ (4,2) / (-1,-2) / (-3,-3) /`. 2: `/ (4,2) / (-4,1) / (3,0) /`. 4: `/ (2,2) / (-1,0) / (-3,-3) /`.",
          "1: `/ (0,2) / (0,3) / (4,0) / (-4,1) / (3,0) /`. 3: `/ (0,2) / (0,-3) / (4,0) / (-4,1) / (3,0) /`.",
        ],
      },
      mixed: {
        title: "Practise: with other colours",
        text: [
          "The star is done, and every time another of the 5 cases waits below. The colours are scrambled too, but do not look at them.",
        ],
      },
    },
  },
  sq1Corners: {
    title: "3. White corners down",
    steps: {
      goal: {
        title: "The goal",
        text: [
          "It is a cube now, and from here on it stays one. Only the colours are left.",
          "First all 4 white corners go below. Then all the yellow ones are on top. Which of them goes where does not matter yet.",
        ],
      },
      small: {
        title: "The small turn",
        text: [
          "On a straight cube, `/` destroys the shape again. A small trick helps: turn the upper layer by 1 first.",
          "Now `/` swaps whole blocks, and the cube stays a cube. After that you can also turn the layers by quarter turns.",
          "At the very end, `(-1,0)` makes it straight again.",
        ],
        notes: [
          "`(1,0)`: the small turn.",
          "`/`: 2 corners go down and 2 come up. It is still a cube!",
          "`/`: back again.",
          "`(-1,0)`: straight again.",
        ],
      },
      two: {
        title: "2 and 2 next to each other",
        text: [
          "2 white corners are next to each other on top, and 2 yellow ones next to each other below. That is the best case.",
          "Turn both pairs to the right half. Then the small turn, `/`, and straight again.",
        ],
        notes: [
          "`(3,0)`: the 2 white ones are on the right on top. Below, the 2 yellow ones are there already.",
          "`(1,0)`: the small turn.",
          "`/`: they change places.",
          "`(-1,0)`: straight again. All white corners are down!",
        ],
      },
      one: {
        title: "Only 1 is on top",
        text: [
          "Make 2 and 2 out of it. Hold 2 yellow corners on top at the right, and below at the right the yellow one together with a white one. `/` also swaps front and back: is the white one on top in front? Then the white one below must be at the back, and the other way round.",
          "3 white ones are on top? It is the same upside down: 2 white ones on top at the right, and below at the right the white one together with a yellow one. Now look at the 2 yellow ones: one in front, the other at the back.",
        ],
        notes: [
          "`(1,0)`: the small turn, and everything is in its place already.",
          "`/`: now 2 white ones are next to each other on top.",
          "`(3,0)`: they go to the right half.",
          "`/`: they change places with the 2 yellow ones.",
          "`(-1,0)`: straight again.",
        ],
      },
      across: {
        title: "Across from each other",
        text: [
          "2 white corners are on top, but in one of the layers the 2 are across from each other. Then just begin: one `/`, and look again.",
          "Never more than 3 slashes are needed. The small turn stays all the time.",
        ],
        notes: [
          "`(1,0)`: the small turn.",
          "`/`: now 3 white ones are on top. You know that case.",
          "`(0,-3)` and `/`: 2 and 2 next to each other.",
          "`(6,3)` and `/`: the 2 pairs change places.",
          "`(-1,0)`: straight again.",
        ],
      },
      four: {
        title: "All 4 are on top",
        text: [
          "Then they go down in 2 pairs. Between them, both layers make half a turn.",
        ],
        notes: [
          "`(1,0)`: the small turn.",
          "`/ (6,6) /`: first 2 go down, then the other 2.",
          "`(-1,0)`: straight again.",
        ],
      },
      practice: {
        title: "Practise",
        text: [
          "How many white corners are on top? Look for 2 next to each other on top, and 2 yellow ones next to each other below. Hold them on the right.",
          "Then `(1,0)`, `/` and `(-1,0)`. With 1, 3 or 4 it needs another `/`.",
        ],
      },
      mixed: {
        title: "Practise: with scrambled edges",
        text: [
          "The edges are scrambled too. They are grey, so look only at the corners.",
        ],
      },
    },
  },
  sq1Edges: {
    title: "4. White edges down",
    steps: {
      goal: {
        title: "The goal",
        text: [
          "Now the white edges go down as well. Then the whole top is yellow, and the whole bottom is white.",
          "The colours on the sides do not match yet. They come next.",
        ],
      },
      two: {
        title: "2 across from each other",
        text: [
          "2 white edges are across from each other on top, and 2 yellow ones below. Hold them in front and at the back, in both layers.",
          "Then do `(1,0) / (-1,-1) / (0,1)`.",
        ],
        notes: [
          "`(3,0)`: the 2 white edges are in front and at the back.",
          "`(1,0)` and `/`: the small turn, and the first slash.",
          "`(-1,-1)` and `/`: both layers 1 back.",
          "`(0,1)`: straight again. 2 edges are down!",
        ],
      },
      one: {
        title: "1 edge at a time",
        text: [
          "In every other case we swap 1 edge with 1 edge. Hold a white one on top at the right, and a yellow one below in front.",
          "Then do `(0,-1) / (1,-2) / (0,3)`, `/`, and the same three turns backwards: `(0,-3) / (-1,2) / (0,1)`.",
          "Are more white edges on top? Do it again for each of them.",
        ],
        notes: [
          "`(0,-1) / (1,-2) / (0,3)`: there.",
          "`/`: the slash in the middle.",
          "`(0,-3) / (-1,2) / (0,1)`: and all the way back. The edge is down!",
        ],
      },
      practice: {
        title: "Practise",
        text: [
          "2 across from each other, on top and below? In front and at the back: `(1,0) / (-1,-1) / (0,1)`.",
          "Otherwise white on top at the right, yellow below in front: `(0,-1) / (1,-2) / (0,3)`, `/`, `(0,-3) / (-1,2) / (0,1)`.",
        ],
      },
      mixed: {
        title: "Practise: up to 4 edges",
        text: [
          "Look first: are there 2 white ones across from each other on top, and 2 yellow ones below? That saves many moves.",
        ],
      },
    },
  },
  sq1Places: {
    title: "5. Corners to their final places",
    steps: {
      goal: {
        title: "The goal",
        text: [
          "Now the colours on the sides count. In each layer the corners go to their final places.",
          "You see that they are right when all neighbours have the same colour on the side they share. The sides of the edges are grey, as they come later.",
        ],
      },
      look: {
        title: "Look for a pair",
        text: [
          "2 corners next to each other are a pair if they have the same colour on the side that they share. Here it is the 2 at the back: both are orange there.",
          "Look at all 4 sides of the layer. There are 4 pairs? Then it is done. Or there is 1, or none.",
          "Turn the layer, until the pair is at the back.",
        ],
      },
      top: {
        title: "The 2 in front, on top",
        text: [
          "The pair on top is at the back. Then the 2 corners in front change places.",
          "Do `/ (3,-3) / (3,0) / (-3,0) / (0,3) / (-3,0) / (3,0)`. These are only quarter turns, so go slowly and it is easy.",
        ],
        notes: [
          "`/ (3,-3) /`: both layers turn, against each other.",
          "`(3,0) / (-3,0) /`: the upper layer, there and back.",
          "`(0,3) / (-3,0) /`: the lower one, and then the upper one.",
          "`(3,0)`: the last quarter turn. All 4 corners are right!",
        ],
      },
      bottom: {
        title: "The 2 in front, below",
        text: [
          "The same for the lower layer: the pair below is at the back.",
          "Do `/ (3,-3) / (0,-3) / (0,3) / (-3,0) / (0,3) / (0,-3)`. It starts in the same way, and then the layers have changed their parts.",
        ],
        notes: [
          "`/ (3,-3) /`: as before.",
          "`(0,-3) / (0,3) /`: the lower layer, there and back.",
          "`(-3,0) / (0,3) /`: the upper one, and then the lower one.",
          "`(0,-3)`: the last quarter turn.",
        ],
      },
      none: {
        title: "No pair at all?",
        text: [
          "Then do the moves once, from any side. After that there is a pair.",
          "Turn it to the back, and do the same moves again.",
        ],
        notes: [
          "`/ (3,-3) / (3,0) / (-3,0) / (0,3) / (-3,0) / (3,0)`: now there is a pair, here in front.",
          "`(6,0)`: it goes to the back.",
          "`/ (3,-3) / (3,0) / (-3,0) / (0,3) / (-3,0) / (3,0)`: and once more. All 4 are right!",
        ],
      },
      practice: {
        title: "Practise",
        text: [
          "Which layer has only 1 pair? Turn the pair to the back.",
          "On top: `/ (3,-3) / (3,0) / (-3,0) / (0,3) / (-3,0) / (3,0)`. Below: `/ (3,-3) / (0,-3) / (0,3) / (-3,0) / (0,3) / (0,-3)`.",
        ],
      },
      mixed: {
        title: "Practise: both layers",
        text: [
          "First the upper layer, then the lower one. No pair? Do the moves once, and look again.",
        ],
      },
    },
  },
  sq1Sides: {
    title: "6. Edges to their final places",
    steps: {
      goal: {
        title: "The goal",
        text: [
          "Only the edges are left. Each one goes between the 2 corners that have its colour. Then the layers are solved.",
        ],
      },
      look: {
        title: "What changes places",
        text: [
          "We use moves that swap 2 pairs of edges at once: in the upper layer the one in front with the one on the right, and in the lower layer too.",
          "Here exactly these are wrong. So first turn each layer, until 2 neighbours that you want to swap are in front and on the right.",
        ],
      },
      swap: {
        title: "Swap in front and right",
        text: [
          "Do `(1,-3) / (0,3) / (-1,-1) / (1,-2) / (-1,3)`.",
          "The corners go away and come back. At the end, only these edges have changed places.",
        ],
        notes: [
          "`(1,-3)` and `/`: the small turn on top, a quarter turn below.",
          "`(0,3)` and `/`: the lower layer back.",
          "`(-1,-1)` and `/`: both layers 1 back.",
          "`(1,-2)` and `/`: 1 on top, 2 back below.",
          "`(-1,3)`: straight again. Solved!",
        ],
      },
      again: {
        title: "One layer is finished?",
        text: [
          "The moves always change both layers. So how do you solve only the upper one? Do them twice, and leave the lower layer as it is in between.",
          "Below, the same 2 edges change places and then change back. On top you turn another pair to the front and to the right.",
          "So this is the plan: finish the lower layer first, and then the upper one.",
        ],
        notes: [
          "`(1,-3) / (0,3) / (-1,-1) / (1,-2) / (-1,3)`: 2 edges below are wrong now. That is fine.",
          "`(3,0)`: only the upper layer turns.",
          "`(1,-3) / (0,3) / (-1,-1) / (1,-2) / (-1,3)`: below everything is right again, and on top as well!",
        ],
      },
      last: {
        title: "Only 2 are wrong",
        text: [
          "Everything is right, and only 2 neighbours on top are swapped. On a normal cube that cannot happen. Cubers call it parity, and it comes about every second time.",
          "Hold the 2 edges in front and on the right. This algorithm is long, and nobody expects you to know it by heart. Follow it here, or on the cheat sheet.",
          "It is another picture, such as 2 across from each other? Then swap as before, until only 2 neighbours on top are left.",
        ],
        notes: [
          "`/ (-3,0) /`: it begins with a quarter turn on top.",
          "`(0,3) / (0,-3) /`: the lower layer, there and back.",
          "`(0,3) / (2,0) /`: now the shape goes away. That has to be.",
          "`(0,2) / (-2,0) /`: 2 below, 2 back on top.",
          "`(4,0) / (0,-2) /`: 4 on top, 2 back below.",
          "`(0,2) / (-1,4) /`: the shape comes back.",
          "`(0,-3) / (0,3)`: the last quarter turns. Both edges are right!",
        ],
      },
      match: {
        title: "Turn the layers right",
        text: [
          "All edges are beside their corners. Now only turn the layers, until they match the left half of the middle layer. That half never moves.",
        ],
        notes: [
          "`(3,0)`: the upper layer matches.",
          "`(0,-3)`: the lower one too.",
        ],
      },
      practice: {
        title: "Practise",
        text: [
          "Which 2 neighbours are wrong? Turn them to the front and to the right, on top and below. Then `(1,-3) / (0,3) / (-1,-1) / (1,-2) / (-1,3)`.",
          "Only 2 on top are wrong? Then it is the long one. “Show me” plays it for you.",
        ],
      },
      mixed: {
        title: "Practise: all the edges",
        text: [
          "First the lower layer, then the upper one. At most 4 swaps are needed, and perhaps the long algorithm at the end. Then turn the layers right.",
        ],
      },
    },
  },
  sq1Middle: {
    title: "7. The middle layer",
    steps: {
      goal: {
        title: "Not straight yet?",
        text: [
          "Both layers are solved, but sometimes the right half of the middle layer is upside down. It is not straight then, as you see here.",
          "That happens about every second time. Is it straight on yours? Then you are finished!",
        ],
      },
      fix: {
        title: "The same thing three times",
        text: [
          "This is the easiest algorithm of all: `/` and `(6,0)`, three times. Everything goes away and comes back, and the middle is straight.",
        ],
        notes: [
          "`/ (6,0)`: the first time.",
          "`/ (6,0)`: the second time.",
          "`/ (6,0)`: the third time. Solved!",
        ],
      },
      practice: {
        title: "Practise",
        text: ["Make the middle straight: `/ (6,0) / (6,0) / (6,0)`."],
      },
    },
  },
  sq1Solve: {
    title: "Your first whole solve",
    steps: {
      full: {
        title: "Solve a whole Square-1",
        text: [
          "The star, the shape of a cube, white corners and edges down, corners and edges to their final places, the middle. You know it all!",
          "Take your time. The list shows how far you are.",
        ],
      },
    },
  },
  sq1Colours: {
    title: "White edges: two neighbours at once",
    steps: {
      goal: {
        title: "Fewer moves, step by step",
        text: [
          "You can solve a Square-1. Now it gets faster! The star, the shape and the white corners stay as they are. After that, you learn to look at both layers at once.",
          "First the white edges. Until now, two neighbours took the long moves twice. With one new algorithm, both go down together.",
          "Cubers call this part EO, for edge orientation: every edge gets its white or yellow side to the right layer.",
        ],
      },
      neighbours: {
        title: "Two next to each other",
        text: [
          "Two white edges are next to each other on top, and two yellow ones below. Hold the white ones in front and on the left, and the yellow ones in front and on the right.",
          "Then do `(1,0) / (3,0) / (-1,-1) / (-3,0) / (0,1)`.",
          "You know most of it: it is `(1,0) / (-1,-1) / (0,1)`, with `(3,0)` before the middle and `(-3,0)` after it.",
        ],
        notes: [
          "`(1,0)` and `/`: the small turn, as always.",
          "`(3,0)` and `/`: a quarter turn on top. This is new.",
          "`(-1,-1)` and `/`: both layers one back.",
          "`(-3,0)` and `/`: the quarter turn goes back.",
          "`(0,1)`: straight again. Two edges are down!",
        ],
      },
      others: {
        title: "Everything else: first across",
        text: [
          "Here three white edges are on top. Or two of them are across from each other in one layer, and neighbours in the other one.",
          "Then hold two that are across from each other in front and at the back, and do `(1,0) / (-1,-1) / (0,1)` first. After that, only one is left for the moves that you know.",
          "All four are on top? Then do the short moves twice.",
        ],
        notes: [
          "`(1,0) / (-1,-1) / (0,1)`: two of the three are down.",
          "`(0,3)`: the last white one is on the right, and a yellow one below in front.",
          "`(0,-1) / (1,-2) / (0,3) / (0,-3) / (-1,2) / (0,1)`: the last one is down too!",
        ],
      },
      practice: {
        title: "Practise: neighbours or not?",
        text: [
          "Neighbours in both layers: white in front and on the left, yellow below in front and on the right. Then `(1,0) / (3,0) / (-1,-1) / (-3,0) / (0,1)`.",
          "Across from each other: `(1,0) / (-1,-1) / (0,1)`. Only one: `(0,-1) / (1,-2) / (0,3) / (0,-3) / (-1,2) / (0,1)`.",
        ],
      },
      mixed: {
        title: "Practise: random edges",
        text: [
          "Look at the edges of both layers, before you turn anything. One algorithm or two?",
        ],
      },
    },
  },
  sq1BothCorners: {
    title: "Corners: both layers at once",
    steps: {
      goal: {
        title: "Four algorithms for two layers",
        text: [
          "Until now, you solved the corners on top, and then those below. That took two long algorithms or more. Now one of them does both, and it is shorter too.",
          "There are four new ones. All of them begin with `(1,0)` and end with `(-1,0)`. In between there are only quarter turns, so they are easy to remember.",
          "Cubers call this part CP, for corner permutation: every corner goes to its final place.",
        ],
      },
      count: {
        title: "Count the pairs in both layers",
        text: [
          "You know what a pair is: two corners next to each other with the same colour on the side that they share.",
          "A layer has four pairs, or one, or none. Look at both layers, and you know which algorithm it is.",
          "Here on top there is one pair, on the left: both corners are blue there. Below there is none.",
        ],
      },
      pairs: {
        title: "One pair in both layers",
        text: [
          "This comes most often. Hold both pairs at the back, on top and below.",
          "Then do `(1,0) / (-3,0) / (3,3) / (0,-3) / (-1,0)`. The two corners in front change places, in both layers.",
        ],
        notes: [
          "`(1,0)` and `/`: the small turn.",
          "`(-3,0)` and `/`: only the upper layer.",
          "`(3,3)` and `/`: both layers.",
          "`(0,-3)` and `/`: only the lower layer.",
          "`(-1,0)`: straight again. All the corners are right!",
        ],
      },
      none: {
        title: "No pair in both layers",
        text: [
          "This is the shortest one. It does not matter how you hold it.",
          "Do `(1,0) / (3,-3) / (-3,3) / (-1,0)`: there and back.",
        ],
        notes: [
          "`(1,0)` and `/`: the small turn.",
          "`(3,-3)` and `/`: both layers turn, against each other.",
          "`(-3,3)` and `/`: and both back.",
          "`(-1,0)`: straight again. All the corners are right!",
        ],
      },
      noneOnTop: {
        title: "No pair on top, one below",
        text: [
          "Hold the pair below on the left.",
          "Only the layer without a pair has to work, so here the upper one. It goes there and back, twice: `(1,0) / (3,0) / (-3,0) / (3,0) / (-3,0) / (-1,0)`.",
        ],
        notes: [
          "`(1,0)` and `/`: the small turn.",
          "`(3,0)` and `/`: the upper layer goes there.",
          "`(-3,0)` and `/`: and back.",
          "`(3,0)` and `/`: there once more.",
          "`(-3,0)` and `/`: and back.",
          "`(-1,0)`: straight again. All the corners are right!",
        ],
      },
      noneBelow: {
        title: "One pair on top, none below",
        text: [
          "The same upside down. Hold the pair on top on the left.",
          "Now the lower layer works: `(1,0) / (0,3) / (0,-3) / (0,3) / (0,-3) / (-1,0)`.",
        ],
        notes: [
          "`(1,0)` and `/`: the small turn stays on top.",
          "`(0,3)` and `/`: the lower layer goes there.",
          "`(0,-3)` and `/`: and back.",
          "`(0,3)` and `/`: there once more.",
          "`(0,-3)` and `/`: and back.",
          "`(-1,0)`: straight again. All the corners are right!",
        ],
      },
      rest: {
        title: "One layer is done already",
        text: [
          "One layer has four pairs, and the other one has one? Then take the long moves that you know for a single layer.",
          "One layer has four pairs, and the other one has none, as here? Then do the moves for one pair in both layers twice: `(1,0) / (-3,0) / (3,3) / (0,-3) / (-1,0)`.",
          "In between, do not turn the layer that was done.",
        ],
        notes: [
          "`(1,0) / (-3,0) / (3,3) / (0,-3) / (-1,0)`: now both layers have one pair. Below it is at the back.",
          "`(6,0)`: the pair on top goes to the back too.",
          "`(1,0) / (-3,0) / (3,3) / (0,-3) / (-1,0)`: and once more. All the corners are right!",
        ],
      },
      practice: {
        title: "Practise: which of the four?",
        text: [
          "One pair in both: at the back, and `(1,0) / (-3,0) / (3,3) / (0,-3) / (-1,0)`. No pair in both: `(1,0) / (3,-3) / (-3,3) / (-1,0)`.",
          "One pair in only one layer: hold it on the left. None on top: `(1,0) / (3,0) / (-3,0) / (3,0) / (-3,0) / (-1,0)`. None below: `(1,0) / (0,3) / (0,-3) / (0,3) / (0,-3) / (-1,0)`.",
        ],
      },
      mixed: {
        title: "Practise: random corners",
        text: [
          "Count the pairs in both layers first. Then hold them right, and do one algorithm.",
        ],
      },
    },
  },
  sq1BothEdges: {
    title: "Edges: both layers at once",
    steps: {
      goal: {
        title: "Two new ones for the edges",
        text: [
          "The edges took the most moves of all until now. You know one algorithm for them, and it always swaps two neighbours in both layers. Two more save many turns.",
          "Cubers call this part EP, for edge permutation: every edge goes to its final place.",
        ],
      },
      count: {
        title: "Count the wrong edges",
        text: [
          "First turn each layer in your mind, until its corners match. An edge is right when it is between the two corners with its colour.",
          "Now count how many edges are wrong, on top and below. Here there are two in both layers, and they are across from each other: in front and at the back.",
          "Two and two, or three and three? Then one algorithm can be enough.",
        ],
      },
      swap: {
        title: "Two neighbours in both layers",
        text: [
          "You know this one. Hold the wrong edges in front and on the right, on top and below.",
          "Then do `(1,-3) / (0,3) / (-1,-1) / (1,-2) / (-1,3)`. Try it without a pause now.",
        ],
        notes: [
          "`(1,-3)` and `/`: the small turn on top, a quarter turn below.",
          "`(0,3)` and `/`: the lower layer back.",
          "`(-1,-1)` and `/`: both layers one back.",
          "`(1,-2)` and `/`: one on top, two back below.",
          "`(-1,3)`: straight again. Solved!",
        ],
      },
      opposite: {
        title: "Two across from each other",
        text: [
          "The wrong edges are across from each other, on top and below. Hold them in front and at the back.",
          "Then do `(1,0) / (5,-1) / (-5,1) / (5,0)`. It is the shortest one of all.",
        ],
        notes: [
          "`(1,0)` and `/`: the small turn.",
          "`(5,-1)` and `/`: nearly half a turn on top, one back below.",
          "`(-5,1)` and `/`: both back again.",
          "`(5,0)`: the upper layer goes on until it matches. Solved!",
        ],
      },
      three: {
        title: "Three in both layers",
        text: [
          "Three edges are wrong in both layers, and one is right. Hold the right one on the left, on top and below.",
          "Now look at the edges in front. On top it belongs at the back, and below it belongs on the right. Then do `(1,0) / (5,-1) / (-3,0) / (1,1) / (-3,0) / (5,0)`.",
          "It begins and ends like the last one. If the edges in front belong somewhere else, begin with the swap of two neighbours.",
        ],
        notes: [
          "`(1,0)` and `/`: the small turn.",
          "`(5,-1)` and `/`: as before.",
          "`(-3,0)` and `/`: a quarter turn back on top.",
          "`(1,1)` and `/`: both layers one further.",
          "`(-3,0)` and `/`: the quarter turn once more.",
          "`(5,0)`: the upper layer goes on until it matches. Solved!",
        ],
      },
      others: {
        title: "Everything else",
        text: [
          "Here all four edges are wrong on top, and two below. No single algorithm does that.",
          "Then swap neighbours once, so that more edges are right than before. After that, count again. Two algorithms are nearly always enough.",
        ],
        notes: [
          "`(1,-3) / (0,3) / (-1,-1) / (1,-2) / (-1,3)`: now three are wrong on top and three below, and you know that.",
          "`(4,0)`: a quarter turn brings the right one to the left, and the small turn is in it already.",
          "`/ (5,-1) / (-3,0) / (1,1) / (-3,0) / (5,0)`: solved!",
        ],
      },
      last: {
        title: "Only two on top: learn the long one",
        text: [
          "Parity comes about every second time. So it is worth learning the long algorithm by heart. Take one part a day, and it stays in your head.",
          "The first and the last part are nearly only quarter turns. In the two parts in the middle, the layers turn by two and by four, and the shape goes away.",
        ],
        notes: [
          "`/ (-3,0) / (0,3) / (0,-3) / (0,3) /`: top back once, and then the lower layer three times.",
          "`(2,0) / (0,2) / (-2,0) /`: two on top, two below, two back on top.",
          "`(4,0) / (0,-2) / (0,2) /`: four on top, two back below, and two again.",
          "`(-1,4) / (0,-3) / (0,3)`: the shape is back, and the lower layer goes there and back. Both edges are right!",
        ],
      },
      practice: {
        title: "Practise: one algorithm",
        text: [
          "Each of these needs only one algorithm. Neighbours: `(1,-3) / (0,3) / (-1,-1) / (1,-2) / (-1,3)`. Across: `(1,0) / (5,-1) / (-5,1) / (5,0)`.",
          "Three and three: the right ones on the left, and `(1,0) / (5,-1) / (-3,0) / (1,1) / (-3,0) / (5,0)`. Only two on top: the long one.",
        ],
      },
      mixed: {
        title: "Practise: random edges",
        text: [
          "All the corners are right. Finish the edges, and then turn the layers until they match the middle. The algorithm trainer has these cases with a timer.",
        ],
      },
    },
  },
  sq1SolveFaster: {
    title: "Your faster Square-1 solve",
    steps: {
      start: {
        title: "Two turns become one",
        text: [
          "You may look at the Square-1 before you begin: at a competition, for 15 seconds. Find three corners in a row, and plan the first turns to the star.",
          "One more thing saves time everywhere. An algorithm often ends with a turn of a layer, and the next one begins with one. Do both at once, without a stop.",
          "Here the white edges end with `(0,1)`, and the corners begin with `(1,0)`. Together that is `(1,1)`.",
        ],
        notes: [
          "`(1,0) / (3,0) / (-1,-1) / (-3,0) /`: two neighbours go down. Now look at the corners already.",
          "`(1,1)`: the end of the first one and the beginning of the next one, in one turn.",
          "`/ (3,-3) / (-3,3) / (-1,0)`: no pair in both layers. Solved!",
        ],
      },
      full: {
        title: "Solve the whole Square-1",
        text: [
          "The star, the shape of a cube, and the white corners as before. Then the white edges, all the corners, and all the edges, with your new algorithms.",
          "Your moves and your longest pause are shown below.",
        ],
      },
    },
  },
};

export const ownSquare1 = {
  layers: "Both layers: the upper one from above, the lower one from below",
  pieces: "Pieces that are left",
  middleLayer: "Middle layer",
  steps: {
    hold: {
      title: "First hold it right",
      text: "Turn both layers until `/` works. Now look at the middle layer in front: the part on the left of the cut must be small and red. Is it orange? Turn the whole puzzle halfway round, like on a table. Is it big? Turn the puzzle upside down. Another colour? The app does not know such a Square-1 yet.",
    },
    upper: {
      title: "The upper layer",
      text: "Look at it from above. Start in front, on the right of the cut, and go around to the right. Tap each piece here in that order. The bright place is the next one.",
    },
    lower: {
      title: "Now the lower layer",
      text: "Tip the puzzle back, so that you see it from below. Start at the top edge, on the right of the cut, and go around to the right again.",
    },
    correct: {
      title: "Correct this piece",
      text: "Tap the right piece below. Or tap another one of the same size in the picture, and the two change places.",
    },
    swap: {
      title: "Correct this piece",
      text: "Tap the piece that belongs there. If both have the same size, they change places.",
    },
    middle: {
      title: "Last, the middle layer",
      text: "Hold the puzzle normally again, and look at the middle layer from the front. Which one is it?",
    },
    compare: {
      title: "Is this your Square-1?",
      text: "Compare both layers with it. Is something different? Tap that piece in the picture to correct it.",
    },
  },
  middle: {
    straight: "Straight, all red",
    turned: "Not straight, with orange",
  },
  likeThis: "Like this",
  orLikeThis: "or like this",
  changeColours: "Change pieces",
  undo: "Take the last one back",
  ready: "I hold it like this",
  confirmClear: "Remove all the pieces of this Square-1?",
  problems: {
    overCut:
      "Only an edge fits into this place, because a corner would lie over the cut. Is there a corner on yours? Then compare the pieces before it again, or turn the layer until `/` works.",
    otherSize:
      "A corner is twice as wide as an edge, so they cannot simply change places. Tap the marked piece again to leave it, and take back the last ones until you are there.",
  },
  finished:
    "This Square-1 is solved. To solve another one, type in its pieces.",
  check: {
    holdMiniAtStart:
      "Hold your Square-1 as at the start: the small red part of the middle layer in front on the left.",
    holdMini: "Hold your Square-1 the same way as this one.",
    look: "Compare both layers with the flat picture, and the middle layer too.",
    lostTitle: "Then we start from your Square-1",
    lostWithoutCentres:
      "That does not matter. Type in all the pieces again, and the app finds the way from there.",
  },
};
