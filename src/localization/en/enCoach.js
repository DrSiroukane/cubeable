// Everything for a coach. Said to the coach, but the tasks are for the class.
import { minxSessions } from "./enMinxPages.js";

export const coach = {
  iTeach: "I teach others",
  // The menu at the top, for who is sometimes the one and sometimes the other.
  role: { choice: "Learner or coach", learner: "Learner", coach: "Coach" },
  start: {
    title: "Do you teach others?",
    text: "Then there is another first page for you, with ready-made sessions for a class or a club, and lessons as big as slides. Your own progress stays as it is.",
    button: "Open the pages for coaches",
  },
  stop: {
    title: "These are the pages for coaches",
    text: "Your own lessons and your progress are still there.",
    button: "Go back to learning",
  },
  intro:
    "Show a little, let everybody try, and look at the cubes. Each session has all of that ready for you.",
  before: {
    title: "Before the first session",
    tips: [
      "Best is one cube for each person. Two can also share one: one turns, and the other says the next move.",
      "Look at the colours of the cubes. Yellow must be opposite white, green opposite blue, and red opposite orange.",
      "A cube that somebody took apart may be impossible to solve. Type its colours in under Solve, and the app tells you.",
      "Print the cheat sheet for everybody. It is also good for practising at home.",
      "The times are only a start. Stay with a part until most of them can do it.",
    ],
  },
  minutes: (count) => `About ${count} minutes`,
  wasHere: "You were here last",
  atTheEnd: "At the end:",
  part: (number, total) => `Part ${number} of ${total}`,
  show: "Show it",
  showButton: "Show it to the class",
  needsBigScreen:
    "To show it to everybody, open this page on a computer or a tablet. On your phone, you can keep this plan in your hand.",
  tryIt: "Everybody tries",
  checkEach: {
    cube: "Look at each cube",
    pyramid: "Look at each pyramid",
    skewb: "Look at each Skewb",
    square1: "Look at each Square-1",
    megaminx: "Look at each Megaminx",
  },
  help: "If somebody is stuck",
  // Above the sessions about a faster way.
  faster: "Faster, for those who can already solve it",
  nextSession: "Next session:",
  more: {
    title: "More for your class",
    text: "Show any other lesson, also about the bigger cubes and about solving blindfolded.",
    timer: "Timer for a contest",
  },
  // On the big screen, for everybody.
  yourTurn: "Your turn!",
  helpOthers:
    "Finished? Help somebody else, with words and not with your hands.",
  clock: {
    label: "Time left",
    start: "Start the clock",
    pause: "Pause the clock",
    more: "One minute more",
    less: "One minute less",
    over: "Time is up. Hands off!",
  },
  sessions: {
    meet: {
      title: "Meet the cube",
      goal: "Everybody knows the pieces and can read a move.",
      rounds: [
        {
          title: "The pieces",
          task: "Hold your cube with the yellow centre on top and the green centre in front. Find the edge with white and red. Then find the corner with white, red and green.",
          checks: [
            "They look for a piece by its colours, and know an edge from a corner.",
            "Ask: can a centre go to another place? No, it only turns on the spot.",
          ],
          help: "Put your finger on a sticker, and ask what other colours this piece has. Then turn the cube together to see them.",
        },
        {
          title: "The moves",
          task: "Look well at your cube. Then make `R U R' U'` six times, slowly, and say each letter. Does it look like before?",
          checks: [
            "The cube stays the same way in their hands, and only one face turns.",
            "With `R` the right side goes up, and with `R'` it comes down again.",
          ],
          help: "Say it in words: right side up, top to the left, right side down, top to the right. Make it together, one move at a time.",
        },
      ],
    },
    cross: {
      title: "The white cross",
      goal: "Everybody has a white cross that matches the centres.",
      rounds: [
        {
          title: "White edges around yellow",
          task: "Hold the yellow centre on top. Put the four white edges around it.",
          checks: [
            "The centre between the four white edges is yellow, and not white.",
            "The white stickers of all four edges face up.",
          ],
          help: "Often a new edge pushes away one that was already on top. Turn the top first, so that there is a free spot.",
        },
        {
          title: "Down to the white centre",
          task: "Take one white edge. Turn the top until its side colour matches the centre below it. Then turn that face twice. Do the same with the other three.",
          checks: [
            "There is a white cross below.",
            "The side colour of each edge matches its centre.",
          ],
          help: "The cross is white, but a side does not match? Bring that edge back to the top with a half turn, and match it first.",
        },
      ],
    },
    corners: {
      title: "The white corners",
      goal: "Everybody can finish the white layer.",
      rounds: [
        {
          title: "The first corner",
          task: "Find a white corner on top, and turn the top until it is above its final place. Hold it in front on the right. Repeat `R U R' U'` until it is right.",
          checks: [
            "White is below, and the two side colours match.",
            "They always finish all four moves before they look.",
          ],
          help: "Count the four moves aloud together. Somebody who stops in the middle loses the cross.",
        },
        {
          title: "The whole layer",
          task: "Finish the white layer. Is a corner stuck below? Bring it to the top first.",
          checks: [
            "All four corners are right, also at the sides.",
            "They turn the whole cube to the next empty slot, and keep white below.",
          ],
          help: "Let them show you one corner. Most mistakes are at the start: the corner is not above its own place yet.",
        },
      ],
    },
    middle: {
      title: "The middle layer",
      goal: "Everybody can put an edge in the middle layer, on both sides.",
      rounds: [
        {
          title: "Left or right",
          task: "Find an edge on top without yellow. Match its side colour with the centre below it. Does it go to the right or to the left? Say it first, and then do the moves.",
          checks: [
            "They match the side colour before they start.",
            "The colour on top tells them the side, and they can say why.",
          ],
          help: "Do the first moves together, and look where the edge goes: first away from its place. That surprises everybody.",
        },
        {
          title: "All four edges",
          task: "Finish the middle layer. No edge without yellow on top? Then one is stuck: take it out first.",
          checks: [
            "The first two layers are finished on all sides.",
            "They still know what to do when an edge is stuck.",
          ],
          help: "Is the white layer broken after a wrong turn? Repair it first with the moves of the last session. It is good practice.",
        },
      ],
    },
    yellow: {
      title: "The yellow cross",
      goal: "Everybody has a yellow cross that matches the centres.",
      rounds: [
        {
          title: "Line, L or only the centre",
          task: "What do the yellow edges on top show: a line, an L or only the centre? Hold it the right way, and do `F R U R' U' F'`. Then look again.",
          checks: [
            "They hold a line from left to right, and an L at the back and on the left.",
            "The first two layers are still finished.",
          ],
          help: "Only the edges count here. Cover the corners with your fingers, and ask again what they see.",
        },
        {
          title: "Match the edges",
          task: "Turn the top until two edges match their centres. Hold these two at the back and on the right, and do `R U R' U R U2 R'`. Then turn the top until all four match.",
          checks: [
            "All four yellow edges match the centres on their sides.",
            "They know what to do if the two edges are opposite each other.",
          ],
          help: "Hold a finger on each of the two edges that match, and turn the whole cube until the fingers are at the back and on the right.",
        },
      ],
    },
    last: {
      title: "The last corners",
      goal: "Everybody has solved a cube with your help.",
      rounds: [
        {
          title: "Each corner to its place",
          task: "Find a corner that is already in its final place, also if it is twisted. Hold it in front on the right, and do `U R U' L' U R' U' L`. Is it not right yet? Do it again.",
          checks: [
            "Each corner has the three colours of the centres around it.",
            "They do not worry about twisted corners yet.",
          ],
          help: "Read the three colours of a corner aloud, and then the three centres around it. Are they the same? Then it is in its place.",
        },
        {
          title: "Twist them, and it is solved",
          task: "Hold a twisted corner in front on the right. Repeat `R' D' R D` until yellow is on top. Then turn only the top, and take the next corner.",
          checks: [
            "Between two corners they turn only the top, and never the whole cube.",
            "They always finish the four moves, also when yellow is already on top.",
          ],
          help: "Say it before they start: the cube will look broken, and that is right. Stay beside them until the last corner.",
        },
      ],
    },
    whole: {
      title: "A whole cube, alone",
      goal: "Everybody has solved a whole cube, with or without the sheet.",
      rounds: [
        {
          title: "From scrambled to solved",
          task: "Scramble your cube well, and solve it. Look at your sheet when you do not know how to go on.",
          checks: [
            "They know which part comes next.",
            "Ask which moves they already know without the sheet, and be glad with them.",
          ],
          help: "Do not take the cube out of their hands. Ask what is finished already, and let them find that part on the sheet.",
        },
      ],
    },
    fullPairs: {
      title: "Know a pair at once",
      goal: "Everybody can say which case a pair is, and solves four new ones with one algorithm each.",
      rounds: [
        {
          title: "Different, or the same?",
          task: "This is for those who know the pairs of Level 2. Work in pairs, with a solved cube, white below. One of you does `R U' R' U' R U' R' U` or `R U R' U2 R U' R' U`, and gives the cube on without turning it. The other one says what is there: different colours on top, or the same? Different is `U' R U R' U R U R'`, and the same is `U' R U R' U2 R U' R'`.",
          checks: [
            "They look first and turn only then: where is white, where is the edge, and what do the two show on top?",
            "They hold the place of the pair in front on the right all the time.",
          ],
          help: "Did it go wrong? Then solve the pair as in Level 2, and make the case again. Let them do the three moves of each part without a stop.",
        },
        {
          title: "One piece is in already",
          task: "In pairs again, with a solved cube. One of you does `R U R' U' R U R'` or `R U' R' U2 R U' R' U'`. The other one says which piece is below already, the corner or the edge, and solves it. For the corner it is `R U' R' U R U' R'`, and for the edge `U R U R' U2 R U R'`.",
          checks: [
            "They say aloud which piece is in, before the first turn.",
            "They notice that both algorithms have two parts: one piece comes out, and both go in.",
          ],
          help: "Let them stop after the first three moves and look where the two pieces are now. Whoever sees that can remember the rest.",
        },
      ],
    },
    oneHand: {
      title: "With one hand",
      goal: "Everybody can do the four moves with the left hand only, and put in a pair with `R` and `U`.",
      rounds: [
        {
          title: "One hand, four moves",
          task: "This is for those who know Level 2. Take a solved cube in your left hand, and put the right hand behind your back. Do `R U R' U'` slowly, six times. Then the cube is solved again.",
          checks: [
            "The thumb is on the centre in front, and the middle finger on the centre at the back.",
            "The ring finger turns the right side, and the index finger turns the top.",
          ],
          help: "Is it too heavy? Let them hold the cube against the table for a moment, or give them one that turns lightly. Stop after ten minutes and shake the hand out. Nobody goes on when it hurts.",
        },
        {
          title: "A pair with two sides",
          task: "Work in pairs, with a solved cube, white below. One of you does `R U R' U'` or `R' U' R`, turns the whole cube a little, and gives it on. The other one looks at the edge on top, and turns the whole cube until the colour on its side is on the right. Now the pair goes in with the left hand only: with `U R U' R'` in front, or with `R' U R` at the back.",
          checks: [
            "They say the colour on the side of the edge aloud, before the first turn.",
            "They know whether the place is in front or at the back, before they start.",
          ],
          help: "Did it go wrong? Then let them do it once with both hands, and only then with one. First they have to see where the pair goes, and speed comes much later.",
        },
      ],
    },
    miniLayer: {
      title: "The white layer",
      goal: "Everybody can make the first layer of a 2x2.",
      rounds: [
        {
          title: "Four corners",
          task: "Start with any white corner, and hold it with white below. Find the corner that goes next to it, and bring it there with `R U R' U'`.",
          checks: [
            "The colours around the side match too, and not only white.",
            "They always finish all four moves before they look.",
          ],
          help: "There are no centres here. Put a finger on the first corner, and let them read its side colours: the next corner must match them.",
        },
      ],
    },
    miniPlaces: {
      title: "The yellow corners",
      goal: "Everybody can bring the yellow corners to their places.",
      rounds: [
        {
          title: "Each corner to its place",
          task: "Turn the top until only one corner is in its final place. Hold it in front on the right, and do `U R U' L' U R' U' L`.",
          checks: [
            "Each yellow corner has the same side colours as the white one below it.",
            "They do not worry about twisted corners yet.",
          ],
          help: "Never only one? Then do the moves once from any side, and look again.",
        },
      ],
    },
    miniTwist: {
      title: "The last twist",
      goal: "Everybody has solved a whole 2x2.",
      rounds: [
        {
          title: "Yellow to the top",
          task: "Hold a twisted corner in front on the right. Repeat `R' D' R D` until yellow is on top. Then turn only the top, and take the next corner.",
          checks: [
            "Between two corners they turn only the top, and never the whole cube.",
            "They always finish the four moves, also when yellow is already on top.",
          ],
          help: "Say it before they start: the white layer will look broken, and that is right. It repairs itself at the end.",
        },
        {
          title: "A whole 2x2",
          task: "Scramble your 2x2 well, and solve it from the start.",
          checks: [
            "They know which part comes next.",
            "Ask which moves they already know without the sheet, and be glad with them.",
          ],
          help: "Do not take the cube out of their hands. Ask what is finished already, and let them find that part on the sheet.",
        },
      ],
    },
    pyraMeet: {
      title: "Meet the pyramid",
      goal: "Everybody can read a move, and all the easy pieces are right.",
      rounds: [
        {
          title: "The pieces",
          task: "Hold your pyramid with yellow at the bottom and green in front. Find a tip, a centre and an edge. Then find the edge with yellow and green.",
          checks: [
            "They tell the pieces apart by their stickers: an edge has two, and a centre has three.",
            "Ask: which pieces can go to another place? Only the edges.",
          ],
          help: "Turn one corner slowly, and ask what moves with it: its tip, its centre and the three edges around it. On some pyramids red and blue are the other way round. That is fine.",
        },
        {
          title: "Tips and centres",
          task: "Scramble your pyramid. Turn each tip until it matches the centre below it. Then turn the left, the right and the back corner until their yellow is at the bottom.",
          checks: [
            "Every tip has the same colours as its centre, on all its sides.",
            "The three lower centres show yellow at the bottom. The edges do not matter yet.",
          ],
          help: "A corner has only three positions. Is it still wrong after one turn? Then turn it once more in the same direction, and it is right.",
        },
      ],
    },
    pyraBottom: {
      title: "The yellow side",
      goal: "Everybody can finish the yellow side.",
      rounds: [
        {
          title: "The first edge",
          task: "Hold a gap below in front. Find its edge on top, and turn the top until the colour of the front faces you on it. On the left: `R U' R'`. On the right: `L' U L`.",
          checks: [
            "They choose the edge by both of its colours, and not only by yellow.",
            "The colour of the front faces them before they start, and not yellow.",
          ],
          help: "Say it in words: open the gap, bring the edge to it, and close the gap. Do the three moves together, one at a time.",
        },
        {
          title: "The whole side",
          task: "Finish the yellow side. Is an edge already below, but wrong? Hold it in front and do `R U' R'`, and it comes to the top.",
          checks: [
            "The colours around the yellow side match too.",
            "They turn the whole pyramid to the next gap, and keep yellow at the bottom.",
          ],
          help: "Is the yellow side broken after a wrong turn? Turn the three lower corners back first, until yellow is at the bottom. Then look for the gaps again.",
        },
      ],
    },
    pyraLast: {
      title: "The last three edges",
      goal: "Everybody has solved a pyramid with your help.",
      rounds: [
        {
          title: "Round to their places",
          task: "Turn the top until its centre matches the sides below. No edge on top is in its final place? Then do `R U R' U R U R'`, and look again. Sometimes it takes the moves twice.",
          checks: [
            "They match the top centre first, before they look at the edges.",
            "They know that a flipped edge can already be in its final place.",
          ],
          help: "Let them read the two colours of one edge aloud. Is it between these two sides? Then all three edges are right, and they can stop.",
        },
        {
          title: "Flip two, and it is solved",
          task: "Are two edges flipped? Hold them on the left and on the right of the front. Then do `R' L R L' U L' U' L`.",
          checks: [
            "The finished edge is at the back before they start.",
            "They do all eight moves without turning the pyramid in their hands.",
          ],
          help: "Say the moves aloud in two groups of four. Did it go wrong? Then finish the yellow side again first. It goes faster each time.",
        },
      ],
    },
    pyraWhole: {
      title: "A whole pyramid, alone",
      goal: "Everybody has solved a whole pyramid, with or without the sheet.",
      rounds: [
        {
          title: "From scrambled to solved",
          task: "Scramble your pyramid well, and solve it. Look at your sheet when you do not know how to go on.",
          checks: [
            "They know which part comes next.",
            "Ask which moves they already know without the sheet, and be glad with them.",
          ],
          help: "Do not take the pyramid out of their hands. Ask what is finished already, and let them find that part on the sheet.",
        },
      ],
    },
    pyraFast: {
      title: "The last edges in one go",
      goal: "Everybody solves the last three edges with one algorithm.",
      rounds: [
        {
          title: "All three go round",
          task: "Work in pairs, with a solved pyramid. One of you does `R U R' U R U R'` or `R U' R' U' R U' R'`, and then turns the top a little. The other one turns the top right, looks at the upper row, and solves it with the other one of the two.",
          checks: [
            "They turn the top until its centre matches, before they look at the edges.",
            "They say first what the front looks like. Like the right side means `U`, and like the left side means `U'`.",
          ],
          help: "Both algorithms turn `R` and `R'` in the same way. Only the top goes the other way. Let them say only the turns of the top aloud.",
        },
        {
          title: "Round and flipped",
          task: "In pairs again, with a solved pyramid. One of you does `R' U' L' U L R`, `L U R U' R' L'` or `R' L R L' U L' U' L`. The other one looks for matches in the upper row, holds the pyramid right, and solves it. The sheet shows how.",
          checks: [
            "They look at all three sides, and find two matches.",
            "Both on the right: they begin with `R'`. Both on the left: with `L`. One on each: the side without a match is in front.",
          ],
          help: "Let them put a finger on each match, and say aloud: right, or left. Did it go wrong? Then solve the pyramid in the usual way, and make a new case.",
        },
      ],
    },
    pyraFaster: {
      title: "A faster pyramid, with a plan",
      goal: "Everybody can plan the start, and knows the average of five solves.",
      rounds: [
        {
          title: "Look first, then turn",
          task: "Scramble your pyramid. Look at it for 15 seconds, and say how you will turn the tips and the centres. Then do it all without a pause, and stop. Do this five times, with a new scramble each time.",
          checks: [
            "They turn a corner and its tip together, without letting go.",
            "While they turn, their eyes already look for the first yellow edge.",
          ],
          help: "Let them plan only the tips first, and later the centres too. A short plan that they remember is better than a long one that they forget.",
        },
        {
          title: "Five solves",
          task: "Solve your pyramid five times, and write down each time. Leave out the best one and the worst one. The average of the three others is your Ao5. The timer in the app does that for you.",
          checks: [
            "They go on slowly from one part to the next, and do not stop. That saves more time than fast hands.",
            "They want to beat their own average, and not the others.",
          ],
          help: "Ask where they stop the longest. Then let them practise only this part a few times, before the next solve.",
        },
      ],
    },
    skewbMeet: {
      title: "Meet the Skewb",
      goal: "Everybody can read a move, and the white centre has its first corner.",
      rounds: [
        {
          title: "The pieces",
          task: "Hold your Skewb so that a corner points at you. Find a corner and a centre. Then find the two corners that have white and green.",
          checks: [
            "They tell the pieces apart: a corner has three stickers, and a centre is one big square.",
            "Ask: can a centre go to another side? Yes. On a normal cube it cannot.",
          ],
          help: "Turn one half slowly, and ask what moves with it and what stays. The corner that points at you always stays. On some Skewbs the colours are in other places. That is fine.",
        },
        {
          title: "The white centre and a corner",
          task: "Scramble your Skewb. Hold the white centre below, and look for a white corner beside it, also with white below. There is none? Then bring one down from the top with `U` or `U'`.",
          checks: [
            "The centre and one corner beside it both have white below.",
            "A corner points at them while they turn, and not a side.",
          ],
          help: "Look first: often it is done already. Turned the wrong way? One more turn in the same direction, and it is right.",
        },
      ],
    },
    skewbLayer: {
      title: "The white side",
      goal: "Everybody can finish the white side.",
      rounds: [
        {
          title: "The first corners",
          task: "Hold a gap below in front, and find its corner on top. On the left, with white in front: `R U' R'`. On the right, with white on the right: `L' U L`.",
          checks: [
            "They choose the corner by all three colours, and not only by white.",
            "The gap is in front before they start.",
          ],
          help: "Say it in words: open the gap, bring the corner to it, and close the gap. Do the three moves together, one at a time.",
        },
        {
          title: "The whole side",
          task: "Finish the white side. White on the left: `L' U' L`. White at the back: `R U R'`. Is a corner already below, but wrong? Hold it in front and take it out first: `R U' R'` if white is in front, and `L' U L` if white is on the right.",
          checks: [
            "The colours around the white side match too.",
            "They turn the whole Skewb to the next gap, and keep white below.",
          ],
          help: "Ask two questions. Where is white? That says which half opens the gap. Is the corner on the left or on the right? That says how to turn the top.",
        },
      ],
    },
    skewbLast: {
      title: "Yellow corners and centres",
      goal: "Everybody has solved a Skewb with your help.",
      rounds: [
        {
          title: "The yellow corners",
          task: "Hold the yellow corners in front. Turn the Skewb like a wheel, until the upper left corner has yellow on top, and the lower right one has yellow on the right. Then do `L R' L' R`, `z2`, `R' L R L'`.",
          checks: [
            "The yellow corners stay in front, also during the half turn like a wheel.",
            "At the end, all four yellow corners show yellow in front. The yellow centre does not matter yet.",
          ],
          help: "Say it aloud together: four moves, a wheel, and the four moves backwards. Are all four corners twisted? Then it takes all of this twice. Did it go wrong? Then finish the white side again first.",
        },
        {
          title: "The centres",
          task: "Bring the yellow centre to the top, with the yellow corners in front. Do `L R L' R'`, `z2`, `R L R' L'`. Then hold white and yellow on the left and on the right, and the centre that is right at the back. Do the same moves once more.",
          checks: [
            "They look at the centre on top first: does it have the colour of the corners in front? If not, they turn the Skewb upside down.",
            "They see that these moves only change centres. All the corners stay right.",
          ],
          help: "None of the last centres is right? Then do the moves once, with any of them on top. After that one is right, and they can go on.",
        },
      ],
    },
    skewbWhole: {
      title: "A whole Skewb, alone",
      goal: "Everybody has solved a whole Skewb, with or without the sheet.",
      rounds: [
        {
          title: "From scrambled to solved",
          task: "Scramble your Skewb well, and solve it. Look at your sheet when you do not know how to go on.",
          checks: [
            "They know which part comes next.",
            "Ask which moves they already know without the sheet, and be glad with them.",
          ],
          help: "Do not take the Skewb out of their hands. Ask what is finished already, and let them find that part on the sheet.",
        },
      ],
    },
    skewbFastCorners: {
      title: "Yellow corners with four moves",
      goal: "Everybody gets all the yellow corners right with the same four moves, once or twice.",
      rounds: [
        {
          title: "All four are twisted",
          task: "Work in pairs, with a solved Skewb and white below. One of you does `x'`, `B'`, `R U R'`, and turns the whole Skewb a little, with white still below. The other one holds it right, and does `R U' R' B`. Then bring white below again with `x`. Is it solved?",
          checks: [
            "Before they start, the side with two yellow stickers of the corners is on the left.",
            "After the four moves they bring white below again, and only then they look.",
          ],
          help: "They know the beginning: `R U' R'` also puts in a white corner. Let them do only this first. Then add `B`, the half below at the back.",
        },
        {
          title: "Two are twisted",
          task: "Now one of you does `x'`, `B'`, `R U R'` twice. The other one looks for the two yellow corners without yellow on top, holds the Skewb right, and does `R U' R' B` and `x` twice.",
          checks: [
            "Both yellow stickers look at them: one in front on the left, and one on the right side at the back.",
            "After the first time, all four are twisted. They see that this is right, and go on.",
          ],
          help: "Held the wrong way? The white side is still whole. Bring it below and look again: no yellow on top means once, and two with yellow on top means twice.",
        },
      ],
    },
    skewbFastCentres: {
      title: "The last five centres",
      goal: "Everybody finishes the five centres with one or two algorithms.",
      rounds: [
        {
          title: "Three in a row",
          task: "Work in pairs, with a solved Skewb. One of you does `L R L' R'`, `z2`, `R L R' L'`, and turns the whole Skewb in any way. Now three centres in a row are wrong. The other one holds the middle one in front, and on top the one that belongs there. Then do the same moves.",
          checks: [
            "They compare each centre with the corners around it, until they have found all three.",
            "They ask: which of the two others belongs in front? This one is on top before they start.",
          ],
          help: "Was the wrong one on top? Then the same three centres are still wrong. Nothing is lost, so they look again, and do the moves once more.",
        },
        {
          title: "Four are wrong",
          task: "Now one of you does `R U L U' L' U' R' U` or `L' U' R' U R U L U'`, and turns the whole Skewb a little, with white still below. The other one looks for the only right centre on the sides, holds it right, and solves it with the matching algorithm.",
          checks: [
            "They count the wrong centres first: three, or four.",
            "The right centre is in front, with yellow on the left. Or it is on the right, with yellow at the back.",
          ],
          help: "It does not fit after a scramble? Then do the moves for three once, with a centre on top that belongs in front. One more centre is right after that, and they look again.",
        },
      ],
    },
    skewbFaster: {
      title: "A faster Skewb, with a plan",
      goal: "Everybody can plan the start, and knows the average of five solves.",
      rounds: [
        {
          title: "Look first, then turn",
          task: "Scramble your Skewb. Look at it for 15 seconds, and say how the first white corner gets to its place. Then do it without a pause, and stop. Do this five times, with a new scramble each time. Who can plan two corners?",
          checks: [
            "They first look for a white corner that already matches beside the white centre.",
            "While their hands put one corner in, their eyes look for the next one.",
          ],
          help: "Let them turn more slowly, but without a stop. Slow hands give the eyes time to look for the next corner.",
        },
        {
          title: "Five solves",
          task: "Solve your Skewb five times, and write down each time. Leave out the best one and the worst one. The average of the three others is your Ao5. The timer in the app does that for you.",
          checks: [
            "They go on slowly from one part to the next, and do not stop. That saves more time than fast hands.",
            "They want to beat their own average, and not the others.",
          ],
          help: "Ask where they stop the longest. Then let them practise only this part a few times, before the next solve.",
        },
      ],
    },
    square1Meet: {
      title: "Meet the Square-1",
      goal: "Everybody knows the pieces, and can read and do a move.",
      rounds: [
        {
          title: "The pieces",
          task: "Hold your Square-1 with yellow on top, and with the small part of the middle layer in front on the left. Find a corner and an edge. How many corners does the upper layer have? And how many edges?",
          checks: [
            "They hold it right: yellow on top, and the small part in front on the left.",
            "They tell the pieces apart: a corner is as wide as two edges.",
          ],
          help: "Put your finger on the cut, and show both halves of the middle layer. The left one never moves, so it always tells them how to hold the puzzle.",
        },
        {
          title: "The moves",
          task: "Do `/ (3,0) /` slowly, and say each move aloud. Then go back: `/ (-3,0) /`. Is it solved again? Now do `/ (6,0)` three times, and look at the middle layer.",
          checks: [
            "The first number turns the upper layer, and the second one the lower layer.",
            "Nobody uses force. If `/` does not go, a corner is in the way.",
          ],
          help: "Let them count on the puzzle: an edge is one wide, a corner two, and both together make a quarter turn. For the lower layer, they tip the puzzle back and look at it from below.",
        },
      ],
    },
    square1Shape: {
      title: "From any shape to a cube",
      goal: "Everybody can bring a scrambled Square-1 back to the shape of a cube.",
      rounds: [
        {
          title: "The star",
          task: "Scramble the shape of your Square-1. Bring three corners next to each other, and hold them on the left on top. Then turn only the lower layer and do `/`, until three corners are next to each other there too. Bring them up, and you have a star.",
          checks: [
            "They only look at the shape, and not at the colours.",
            "The three corners on top stay on the left of the cut.",
          ],
          help: "Ask where three corners are next to each other. If they are nowhere, turn the layers a little, do `/`, and look again. Nothing can go wrong here, so let them try.",
        },
        {
          title: "The shape of a cube",
          task: "Count the edges between the two corners in the lower layer, on the shorter way round. Find this number on your sheet, hold the lower layer like there, and do the moves.",
          checks: [
            "They count on the shorter way round, so never more than 4.",
            "The lower layer looks exactly like the picture before they start.",
          ],
          help: "One reads the moves aloud, and the other one turns. Did it go wrong? Then make a new star. That is good practice, and the second time it is much faster.",
        },
      ],
    },
    square1White: {
      title: "White below, yellow on top",
      goal: "Everybody can bring all the white pieces down, and the cube keeps its shape.",
      rounds: [
        {
          title: "The white corners",
          task: "Turn two white corners on top to the right half, and two yellow ones below to the right half. Then do `(1,0) / (-1,0)`. Go on until all the white corners are below.",
          checks: [
            "They never forget the small turn `(1,0)` before the first `/`.",
            "In between, they turn the layers only by quarter turns (3) or half turns (6).",
          ],
          help: "Did the shape break? Then there was no small turn. Do `/` once more, and the cube is back. Then begin with `(1,0)`.",
        },
        {
          title: "The white edges",
          task: "Hold a white edge on top at the right, and a yellow one below in front. Then do `(0,-1) / (1,-2) / (0,3)`, `/`, `(0,-3) / (-1,2) / (0,1)`. Go on until the whole bottom is white.",
          checks: [
            "The cube is straight before the first move.",
            "They look for the quick way first: two white edges across from each other on top, and two yellow ones below.",
          ],
          help: "The second half is the first one backwards. Let them say it: there, a slash, and back.",
        },
      ],
    },
    square1Last: {
      title: "The final places",
      goal: "Everybody has solved a Square-1 with your help.",
      rounds: [
        {
          title: "The corners",
          task: "Look for two corners with the same colour on their side, and hold them at the back. Is the other pair on top wrong? Then do `/ (3,-3) / (3,0) / (-3,0) / (0,3) / (-3,0) / (3,0)`. Is it below? Then `/ (3,-3) / (0,-3) / (0,3) / (-3,0) / (0,3) / (0,-3)`.",
          checks: [
            "They look at all four sides of a layer before they begin.",
            "They turn only by quarter turns, so the shape always comes back to a cube at the end.",
          ],
          help: "No two corners fit together? Then do the moves once, from any side, and look again. If somebody loses the way, bring the white pieces down again and start this part once more.",
        },
        {
          title: "The edges and the middle",
          task: "Finish the lower layer first, and then the upper one: `(1,-3) / (0,3) / (-1,-1) / (1,-2) / (-1,3)`. Are only two edges on top left? Then take the long moves from your sheet. At the end, make the middle straight: `/ (6,0)` three times.",
          checks: [
            "The two edges that change places are in front and on the right, on top and below.",
            "They do the long moves together with somebody who reads them aloud.",
          ],
          help: "The long moves come about every second time. That is no mistake of theirs, so say it before they begin. The shape goes away in the middle of them, and it comes back.",
        },
      ],
    },
    square1Whole: {
      title: "A whole Square-1, alone",
      goal: "Everybody has solved a whole Square-1, with or without the sheet.",
      rounds: [
        {
          title: "From scrambled to solved",
          task: "Scramble your Square-1 well, and solve it. Look at your sheet when you do not know how to go on.",
          checks: [
            "They know which part comes next.",
            "Ask which moves they already know without the sheet, and be glad with them.",
          ],
          help: "Do not take the Square-1 out of their hands. Ask what is finished already, and let them find that part on the sheet.",
        },
      ],
    },
    square1FastCorners: {
      title: "White edges and all the corners",
      goal: "Everybody looks at both layers at once, and solves all the corners with one algorithm.",
      rounds: [
        {
          title: "Two white edges at once",
          task: "Begin with a solved Square-1, and do `(0,-1) / (3,0) / (1,1) / (-3,0) / (-1,0)`. Now two white edges are next to each other on top. Bring both down with `(1,0) / (3,0) / (-1,-1) / (-3,0) / (0,1)`. Do it again, until you no longer need the sheet.",
          checks: [
            "The white edges are in front and on the left on top. The yellow ones are in front and on the right below.",
            "They tell apart: next to each other, or across from each other. Only then they choose the moves.",
          ],
          help: "After a scramble there are three or four white edges on top? Then do `(1,0) / (-1,-1) / (0,1)` first, with two that are across from each other in front and at the back. Then look again.",
        },
        {
          title: "All the corners",
          task: "Work in pairs, with a solved Square-1. One of you does one of the four algorithms for the corners from the sheet, and gives it to the other one. This one counts the pairs in both layers, finds the algorithm, and does it once more. Then it is solved.",
          checks: [
            "They count the pairs on top and below, before they turn anything.",
            "One pair in both layers: both are at the back. A pair in only one layer: it is on the left.",
          ],
          help: "Let them put a finger on one side after the other, and compare the two corners there. All four algorithms begin with `(1,0)` and end with `(-1,0)`, so only the middle is new.",
        },
      ],
    },
    square1FastEdges: {
      title: "All the edges",
      goal: "Everybody finishes the edges with one or two algorithms, and has tried the long one.",
      rounds: [
        {
          title: "Count, and then choose",
          task: "Work in pairs, with a solved Square-1. One of you does `(1,-3) / (0,3) / (-1,-1) / (1,-2) / (-1,3)` or `(1,0) / (5,-1) / (-5,1) / (5,0)`, and turns the layers a little. The other one counts the wrong edges, holds them right, and solves it with the matching algorithm.",
          checks: [
            "They turn each layer until its corners match, and only then they count.",
            "Two neighbours are in front and on the right. Two across from each other are in front and at the back.",
          ],
          help: "Let them say it aloud, first for the upper layer and then for the lower one: two neighbours, two across, or three. For everything else they swap two neighbours once, and count again.",
        },
        {
          title: "The long one",
          task: "Begin with a solved Square-1, and do the long moves for parity from your sheet, one part after the other. Now two edges on top have changed places. Do the same moves once more, and it is solved again.",
          checks: [
            "One reads a part aloud, and the other one turns. Then they swap.",
            "They look at the shape after each part. At the end it is a cube again.",
          ],
          help: "Nobody has to know it by heart today. Let them learn only the first part, and read the rest. Next time comes the next part.",
        },
      ],
    },
    square1Faster: {
      title: "A faster Square-1, with a plan",
      goal: "Everybody can plan the start, and knows the average of five solves.",
      rounds: [
        {
          title: "Look first, then turn",
          task: "Scramble your Square-1. Look at it for 15 seconds, find three corners next to each other, and say your first moves to the star. Then make the star without a pause, and stop. Do this five times, with a new scramble each time.",
          checks: [
            "They know their first moves before they turn anything.",
            "They do the last turn of one algorithm and the first turn of the next one together: `(0,1)` and `(1,0)` become `(1,1)`.",
          ],
          help: "Let them plan only up to the first `/`, and later one more. A short plan that they remember is better than a long one that they forget.",
        },
        {
          title: "Five solves",
          task: "Solve your Square-1 five times, and write down each time. Leave out the best one and the worst one. The average of the three others is your Ao5. The timer in the app does that for you.",
          checks: [
            "They go on slowly from one part to the next, and do not stop. That saves more time than fast hands.",
            "They want to beat their own average, and not the others.",
          ],
          help: "Not enough time for five? Then three are fine too, and the middle one counts. Ask where they stop the longest, and let them practise only this part.",
        },
      ],
    },
    ...minxSessions,
  },
};
