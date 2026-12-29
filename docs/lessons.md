# Lessons

[← Back to the README](../README.md)

On the **Learn** tab, each puzzle shows only the lesson to go on with. **Show all lessons** opens its levels, where the lessons are on a winding path. The exercises on the **Practise** tab and the progress on the **Me** tab are sorted by puzzle too: a row for each one (`src/features/home/PuzzleRow.jsx`) opens to show its levels. A green button is done, a ring shows how much of a lesson is done, and the star is where to go on: with the last lesson, or with the next one if that is done. A small tag has the name that cubers use, such as F2L or 2-look OLL, for who wants to search for more. Nothing is locked, as some people already know the first lessons. `src/features/home/LessonPath.jsx` draws it, and `findNextLesson` in `src/lessons/lessons.js` finds the star.

The 3×3 has five levels, and four extra ones:

- **Level 0** — how the cube works, and how moves are written. It needs no knowledge at all: it explains what a piece, a sticker, a centre, an edge, a corner and a layer are, and ends with exercises of one and two moves.
- **Level 1** — the beginner (layer by layer) method, in seven stages.
- **Level 2** — a faster method in six stages: the cross, corner and edge pairs (F2L), and the last layer in four short stages with 16 algorithms. It ends with two lessons for a smoother solve: pairs at all four places, and looking ahead.
- **Level 3** — finish the last corners and edges in one go (PLL). The algorithms come in five packs that belong together, and use as few new parts as possible. For a case that the learner does not know yet, the two steps of Level 2 always work.
- **Level 4** — turn the whole top yellow in one go (OLL). All 57 cases, in eleven packs that are made from the same parts: the four moves, a Sune with two layers, two yellow crosses, and so on. It ends with a full solve.
- **Extra** — one algorithm for each of the 41 cases of a corner and edge pair (full F2L). Four are known from Level 2. The others come in seven packs, sorted by where the two pieces are, with each case next to its mirror image. It saves hardly any moves, only about one in all four pairs, but the learner does not have to stop and think in the middle of a pair. The lesson says so too. This level does not count for the progress of the 3×3 either.
- **Extra** — when the yellow cross is already there, turn the top yellow and solve its corners in one go (COLL). All 40 cases, of which seven are known from Level 2. The others come in seven packs, one for each shape. Most of them are made from the Sune, the headlights and the corner moves of Level 1. Nobody needs this level, so it does not count for the progress of the 3×3.
- **Extra** — when the last pair is joined on top and the yellow cross is already there, put the pair in and turn the whole top yellow at once (Winter Variation). All 27 cases, of which one is the usual `R U' R'`. The others come in four packs: only inserts, an insert and a Sune, and two where another side helps. This level does not count either.
- **Extra** — solve with one hand (OH), the left one. Four lessons only need Level 2: how to hold the cube and which finger does what, the pairs with nothing but `R` and `U`, the last edges without the middle layer, and a whole solve. The other three are for who knows Level 3 and Level 4, and replace the 14 algorithms there that turn the left side, the back or the middle layer. What the lessons say about the fingers comes from [the guide of Michael Atkinson and Chris Hardwick](https://www.speedcubing.com/chris/3x3onehand.html), and nobody can test that with a computer. This level does not count either.

The 2×2 has two:

- **Your first solve** — the white layer, then the yellow corners, with the moves of Level 1. New is that there are no centres, so the corners have to match each other.
- **Solve faster** — the Ortega method in three stages: a white face, a yellow face, and then the sides of both layers together. It has 12 algorithms, and most of them are known from the 3×3.

The 4×4 has two:

- **Your first solve** — make it a 3×3 by building the centres and pairing the edges, and then solve it like in Level 1. Two lessons are about what can go wrong at the end: one edge is flipped, or two edges are swapped.
- **Solve faster** — the Yau method: three white edges come before the other centres, so that the white cross is finished on the way. The other edges get paired two at a time with one short move, and the rest is like Level 2.

The 5×5 has two as well:

- **Your first solve** — the same plan. The centres get two moves for single pieces, which only differ in one layer. Nine edges are joined with one short move, and the last three with the algorithms of the 4×4.
- **Solve faster** — the Yau method again. New are a move for single centre pieces that leaves the white edges alone, joins from the left, what to do when two parts are swapped at the end, and the last edges of Level 2 without the middle layer.

**Blindfolded** is for people who can already solve a cube. Each size of cube has a section of its own there, with its own progress. Nothing is locked, but the 3×3 needs what the 2×2 teaches, and the 4×4 needs M2.

The 2×2 blindfolded has two levels:

- **Letters** — every sticker has a letter, from A to X, like cubers use everywhere (Speffz). They stay the same in all languages. The learner finds out where a sticker belongs, and follows the letters through a scrambled cube until they are back at the start.
- **A 2×2** — one algorithm swaps two corners and leaves the others alone (the Old Pochmann method). Each letter needs a turn or two, the swap, and the same turns back. Then come cycles that end too early, a simple way to remember letters (two of them make a word, and the words a story), and the first solves with a covered cube.

The 3×3 blindfolded has three, one more with a single algorithm, and three for who wants to be faster:

- **The edges** — the edges of a 3×3 in the same way. Their swap is an algorithm of Level 2 (the T perm), which also swaps two corners. So the corners are grey here, as every second letter puts them back. Most letters need one or two turns, and each of the others becomes one of those after a first turn.
- **The surprises** — the corners of a 3×3, where also the corner below at the back left can be wrong. Then an odd number of letters: each swap takes two other pieces along, and after an odd number that is left over. One algorithm for this parity repairs it (an R perm of Level 3), after the edges and before the corners.
- **The whole 3×3** — the corners go into the head first and the edges second, and they are solved the other way round. The learner writes both lists with the cube covered, then turns the covered cube, and then tries a real one. The last step says what can come next (M2 and 3-style).
- **The T method** — an optional level, right after the whole 3×3. DrSiroukane worked it out without a tutorial, and the first lesson and the cheat sheet say so. It is the idea of Old Pochmann with nothing but the T perm: for the edges as before, for the corners with another buffer (C) and swap spot (B), and once more after an odd number of letters for the edges. The T perm also swaps the edges B and D, so the turns before it leave these two and the buffer alone. The back and the bottom are enough for 15 of the 21 letters. The others borrow the right side, and three of them the front too.
- **Faster edges** — an optional level about M2, which does not count for the percentage. The swap is half a turn of the middle layer, with another buffer (U) and another swap spot (A). Three rules cover sixteen letters, and one letter is the swap spot itself. The four letters in the middle layer have moves of their own, and trade them when they are the second letter of a word. The parity algorithm after an odd number has seven moves.
- **Two corners at once** — an optional level about 3-style. The learner does not get a list of 378 algorithms, but the idea behind them: a turn takes one corner to its place, a fetch of three moves brings the next one, and then both are undone. It starts with one of the letters on top, then the same the other way round, then the left side and the back, and at last the pairs that need a move before. A step gives the moves for any two letters. A letter that is left over, and two letters of the same corner, are solved the old way.
- **Two edges at once** — an optional level about 3-style for the edges. It starts with what the learner knows already: with A as the first letter, the fetch is what M2 has taught. Then the middle layer turns to I and S, then the front or the bottom turns and the middle layer is in the fetch, and at last the pairs that need a move before. A letter that is left over goes with M2. A whole 3×3 in pairs takes about 110 moves.

The 4×4 blindfolded has two levels so far:

- **The wings** — a 4×4 has 24 wings, and each of them needs only one letter. They are solved like the edges with M2, but the swap is half a turn of the right inner layer alone (`2R2`). Most letters have the same moves as with M2. The four in the left inner layer all go by way of Q, and only I and S have moves of their own. The centres are solved here already. For about 22 letters, the learner makes a walk through their own home in the head, and puts a small story at each place.
- **The centres** — the four centre pieces of a side have the letters of its corners. They look the same, so there is often a choice, and any wrong place of the right side will do. The swap is `U2`. For most letters, one inner layer takes the swap spot down, another one brings the piece, and the first one goes back up. After an odd number of letters, one more `U2` ends it. Here the corners and the edges are solved already, and the corners show the colour of each side.
- **The whole 4×4** — first the centres, then the wings, and at last the corners, so that nothing gets lost on the way. Each of the three can be odd alone. The centres need one more `U2`, and the wings and the corners each have a parity algorithm (`BIG_HALF_REPAIR` and `BIG_CORNER_REPAIR`). About 47 letters are remembered as two walks and a short story.

And two about a 5×5:

- **The edge centres** — a 5×5 has five kinds of pieces to solve, and only one is new: the centre pieces next to an edge. They have the letters of the edges. The swap is `U2` again, and the moves are those of the 4×4 with `E` and `M` instead of some inner layers.
- **The whole 5×5** — first a short lesson about each kind that is known: the corner centres and the wings from the 4×4, and the middle edges from M2. Four letters of M2 have other moves here (`BLIND_WAYS.middleEdges`), as no side may stay turned while the edge centres in the middle layer are on the wrong side. Then come the plan, with the parity algorithms of M2 and of the 4×4, and the whole cube with about 76 letters.

Each stage shows its goal, explains how to recognise each case, plays the moves with a short reason for each part, and then lets you practise. Stickers that do not matter yet are grey, and the app notices when you reach the goal.

The cube shows what the words are about. While you read, the camera moves around it, and it looks from below if the step is about white. Short moves play over and over with a note for each part, until you touch the buttons of the player. The names of the colours have their own colour, and the words that a beginner has to learn are bold where a step uses them first. A blue glow under the text means that there is more to read. For people who ask their device for less motion, nothing moves by itself.

Most lessons of Level 0 and Level 1 have a step with small questions, such as "Tap a corner" or "Where is it when the cube is solved? Tap that place.". You answer by tapping the cube, and dragging still looks around it. A wrong answer says what you tapped and what to look for. After two wrong answers, or with **Show me**, the right one lights up, and the question comes back at the end with another cube.

Each lesson that teaches an algorithm with a name asks for it once **from memory**: all of them in Level 1, and the big sandwich and Antisune in Level 2. Its moves are not written anywhere. There is an empty place for each one, which fills in with every right move. A wrong move is told at once, and you take it back. There, the light bulb shows the next move with the first tap. In the code, such a step has `isMemory`, and its `cases` are only the algorithms themselves.

Who solves a whole cube without the light and without **Show me** gets a trophy next to the tick, in the lesson and on the road of the Learn tab. The light at the start of the first solve does not matter if it is off before the first turn.

Your progress is saved in the browser. A step with moves gets a tick when you have watched all of them. Going straight to the last one does not count. A step that only has words gets it when you open it, and an exercise when you have solved it yourself. You can always go on without a tick. Questions get their tick when you have answered them all without help. The list of lessons says how many exercises are left.

## How the pyramid works

The Pyraminx has its own files in `src/puzzles/pyramid/`, so that the code of the cubes stays as it is. Where a cube has its size, it has the name `PYRAMID`.

- `pyramidMoves.js` has the pieces and the moves, in the same form as those of a cube. The four corners are every second corner of a cube, and the six edges are in the middle of its faces, so a third of a turn only needs whole numbers. `U`, `L`, `R` and `B` turn a corner, a small letter only its tip, and `y` the whole pyramid. A turn only has `'` behind it, as two turns are one turn the other way.
- `pyramidShape.js` is all that `three-app.js` asks when it does not show a cube: how the pieces look, where the arrows and signs go, what a swipe turns, and from where the camera looks. Each piece is a block of its own with round edges. The space between two stickers is as wide as on a cube, so that both look as if they were made in the same way.
- `pyramidStages.js`, `pyramidSolver.js` and `pyramidLessons.js` have the stages, a solution with a reason for each part, and the lessons, each for both levels. Level 1 solves the last three edges in two stages, and Level 2 (L3E) in one: `LAST_THREE` has its five algorithms. The words are in `src/localization/en/enPyramid.js`, `frPyramid.js` and `arPyramid.js`.
- `pyramidFigure.js` finds the picture from above beside the 3D pyramid, which only shows two sides at once. `drawPyramid.js` finds out what is in sight there, and `PyramidPicture.jsx` draws it, also for the cheat sheets and the trainer.
- `pyramidShortest.js` has [the shortest solution](solving.md#the-computer-solver), and `pyramidScramble.js` the scrambles of the timer. Both search with `pyramidSearch.js`.

`pyramidLessons.test.js` checks that what the lessons say is true for the pyramid beside them.

## How the Skewb works

The Skewb has its own files in `src/puzzles/skewb/`, and the name `SKEWB` where a cube has its size. It has lessons, and it is on the Solve tab, also [with the colours of a real one](own-cube.md#a-skewb). It is also in the [timer](timer.md), on a [cheat sheet](#cheat-sheets), and in the [sessions for a class](coach.md). The [trainer](trainer.md) has the cases of Level 2.

- `skewbMoves.js` has the 8 corners and the 6 centres, with the names and colours of those of a cube, and the moves. The letters are those of competitions: `R`, `L`, `U` and `B` turn half of the Skewb around a corner, and the corner that points at you never moves. `x`, `y` and `z` turn the whole. A corner turn only has `'` behind it, but `z2` is there, as the method needs it. A 2×2 view can also have 14 pieces, so `markAsSkewb` puts a sign on the views of a Skewb.
- `skewbShape.js` is what `three-app.js` asks when it shows one, like `pyramidShape.js`. `roundPiece.js` gives the pieces the same round edges and spaces as those of a cube.
- `skewbStages.js`, `skewbSolver.js` and `skewbLessons.js` have the stages, a solution with a reason for each part, and the lessons, each for both levels. The words are in `src/localization/en/enSkewb.js`, `frSkewb.js` and `arSkewb.js`.

- `skewbShortest.js` has [the shortest solution](solving.md#the-computer-solver).

The method needs little to remember: four ways to put in a white corner, which follow one rule (`PUT`), then `TURN_CORNERS` for the yellow corners and `MOVE_CENTRES` for the centres. The last two are both four moves, `z2`, and the same four moves backwards. A whole solve takes about 40 moves.

Level 2 begins in the same way, and takes about 33. White then stays below. `LAST_CORNERS` turns the yellow corners: `R U' R' B` once if all four are twisted, and twice if two are. `LAST_CENTRES` has five ways to finish the last five centres (L5C) at once: three of them are `MOVE_CENTRES`, held in another way, and the two others exchange two pairs. A third of all positions need only one of these, and no position needs more than two. The solver chooses the first of two by the rules that the lesson gives, and `skewbLessons.test.js` checks that.

`skewbLessons.test.js` checks that what the lessons say is true for the Skewb beside them, and `skewb.test.js` solves many scrambled ones, however they are held.

## How the Square-1 works

The Square-1 has its own files in `src/puzzles/square1/`, and the name `SQUARE1` where a cube has its size. It is on the Solve tab too, also [with the pieces of a real one](own-cube.md#a-square-1), in the [timer](timer.md), on a [cheat sheet](#cheat-sheets), and in the [sessions for a class](coach.md). The [trainer](trainer.md) has the cases of Level 2. It changes its shape, so more is different than with the other puzzles.

- `square1Moves.js` has the 8 corners, the 8 edges and the two halves of the middle layer, with the names and colours of those of a cube. Each layer has 12 units: an edge is one wide, and a corner two. Inside, a position is two texts with 12 letters (`readState`), a capital one for a corner. The moves are those of competitions: `(1,0)` turns the upper layer by one unit, `(0,1)` the lower one, and `/` turns the right half over. The words call it a slash. It only works when no corner is in the way (`canSlash`).
- A learner turns a layer to the next place where `/` works, and `resolveTurn` finds it. While somebody follows a solution or a hint, one press goes as far as that says. `followPlan` compares what was turned with the plan, as a layer can get there in several steps.
- The puzzle is always held in the same way, as at competitions: yellow on top, and the small part of the middle layer in front on the left. On a usual Square-1, that part is red. The pieces have the letters of the places where they belong, and `square1Colours.js` says which colour each place has. So there are no turns of the whole puzzle.
- `square1Shape.js` is what `three-app.js` asks when it shows one, like `skewbShape.js`.
- `Square1Figure.jsx` shows both layers as flat pictures beside the 3D view, because nobody can see them at the same time there. The upper one is from above, and the lower one as if the puzzle was tipped back, so clockwise is clockwise in both. `drawSquare1.js` finds the lines. A step with `hidesLayers` does not have the pictures, as nobody has explained them yet.
- `square1Stages.js`, `square1Solver.js` and `square1Lessons.js` have the stages, a solution with a reason for each part, and the lessons. A step can have `pieces`, which light up all the time. The words are in `src/localization/en/enSquare1.js`, `frSquare1.js` and `arSquare1.js`.

- `square1Search.js` has [a short solution](solving.md#the-computer-solver). `square1Scramble.js` turns such a solution around for the scrambles of the timer: it picks one of the 3678 shapes in which `/` is possible, and fills it with the pieces. `square1Star.js` has the shortest way to the star, for the hint of the timer.

The method first makes a star, with six corners on top. From there, five short sequences (`SHAPE_CASES`) lead to a cube. The rest keeps the shape: white corners down, white edges down, the corners and then the edges to their final places, and the middle layer. Only the case with two wrong edges, the parity, needs a long sequence.

Level 2 is the same until the white corners are below. Then it looks at both layers at once, which takes about 77 moves in place of 100. A computer search for the fewest slashes found its algorithms, and only those that save much or are easy to remember are in it:

- `SAME_COLOURS` (EO) brings two neighbours among the white edges down.
- `BOTH_CORNERS` (CP) has four algorithms for the corners of both layers. Which one it is depends on how many pairs each layer has. They all begin with `(1,0)`, end with `(-1,0)`, and only have quarter turns in between.
- `BOTH_EDGES` (EP) has the swap of Level 1, two new ones for edges that are across from each other and for three in each layer, and the long one for the parity.

`FAST_SQUARE1_STAGES` has the same goals as `SQUARE1_STAGES`, but other names for these three, so that each has its own lesson. For the edges, the solver counts back from the end how many slashes every position needs, and takes the shortest way.

`square1Lessons.test.js` checks that what the lessons say is true for the Square-1 beside them, and `square1Solver.test.js` solves many scrambled ones.

## How the Megaminx works

The Megaminx has its own files in `src/puzzles/megaminx/`, and the name `MEGAMINX` where a cube has its size. It is on the Solve tab too, also [with the colours of a real one](own-cube.md#a-megaminx), in the [timer](timer.md), on [cheat sheets](#cheat-sheets), and in the [sessions for a class](coach.md). The [trainer](trainer.md) has the cases of Level 2. There is no shortest solution for it, as no computer can find that in a moment.

- `minxTurns.js` has the twelve sides, and the 60 ways to turn the whole so that it looks the same. A piece only keeps the number of one of them, so nothing is ever rounded.
- `minxMoves.js` has the 12 centres, the 30 edges and the 20 corners, and the moves. The letters are those of cubers: `U`, `F`, `R` and `L` as on a cube, `BR` and `BL` at the back, and `DR` and `DL` below the front. A turn is a fifth, so `R2` and `R2'` are not the same. `R++` and `D++` are only for scrambles. Inside, each side has one letter, as the names of the pieces are made of them: `NAMES_OF_SIDES` says which is which.
- `minxColours.js` has the twelve colours, those of competitions. White is below and grey on top all the time. The six colours of a cube keep their letters, their words and their signs, and the six others have names.
- `minxShape.js` is what `three-app.js` asks when it shows one, like `skewbShape.js`. `minxSide.js` finds from where the pieces of a step can be seen best, as more of its sides are hidden than of a cube.
- `minxStages.js`, `minxSolver.js` and `minxLessons.js` have the stages, a solution with a reason for each part, and the lessons, each for both levels. The words are in `src/localization/en/enMinx.js`, and those of the other pages in `enMinxPages.js`. The other languages have the same files.
- `minxDrawing.js` knows where the stickers are on a flat picture, for the sheets, the timer and the sides to type in.

Level 1 goes from the bottom to the top, in ten stages: the white star, the white corners, the five edges above them, the lower half of the five sides, the corners and the edges above, and then the grey side, first its star, then the edges, the places of the corners, and their twist. So most of it is what somebody knows from a 3×3. At the five sides, the front turns away first and comes back at the end. In between, its gap is where that of a cube would be. It takes about 320 moves.

Level 2 takes about 180. The corner and the edge beside it go in together, from the white side up to the last layer. Then the corners get grey on top at once (`GREY_FACE`, 16 cases in three packs), and at last the corners and the edges change places (`LAST_MINX_CORNERS` and `LAST_MINX_EDGES`). For these, only the algorithms that do most are in the lessons, and the others are two of them. `minxCases.js` finds out where the grey stickers look, for the words about a case.

`minxLessons.test.js` checks that what the lessons say is true for the Megaminx beside them, and `minx.test.js` solves scrambled ones in both ways.

## How the blindfolded course works

In `lessons.js`, `blind2` and `blind3` are puzzles like the 2×2 and the 3×3, with levels of their own in `PUZZLE_LEVELS`. For another size, add it to `BLIND_SIZES`, give it levels, and add its screen to the words. If it needs another puzzle first, `LEVELS_BEFORE` in `LearnTab.jsx` says which levels.

`src/solvers/blindLetters.js` knows which letter belongs to which sticker, and follows them. The corners and the edges have the same letters, so each of them has its own set in `LETTER_SETS`. For the corners, the buffer is the one with A, E and R, and the swap spot is P. For the edges, the buffer has B and M, and the swap spot is D. `letterKind` of a lesson says which ones it is about. It can also be `both`, and the lessons with a 2×2 do not have it. `BLIND_WAYS` in `blindSolver.js` has the swap and the turns of each letter. There are many right orders of letters, because a learner chooses where a new cycle begins. So `checkLetters` does what the letters say, and looks at how many corners come right. It accepts every way that solves the cube, and it can name the first wrong letter.

The scrambles of a 2×2 only turn the right, the top and the front side. So the white, blue and red corner stays where it is, which is also how a learner holds a real 2×2.

A step with `letters` shows those letters on the stickers. A step with `task` asks for letters: `write` along the cube, `blind` from memory with the cube covered, and `remember` without a cube. `count` is how many letters it takes, `minLoops` how many cycles there are at least, and `isGuided` lights up the corner to look at. In a step with `hasCover`, the learner makes the turns while the cube is covered, and `hasSwap` gives a button for the whole swap. For a whole 3×3, `count` is `{ edges, corners }` or a list of those. In the texts, `{A}` is the sign of a letter, and a move stays between backticks.

`solveBlindWhole` solves the edges, does the parity algorithm if they had an odd number of letters, and solves the corners. When the edges are done, nothing on the cube says that their number was odd. So it also gets the cube of the start, and "Show me" does not forget the parity algorithm.

Every cuber holds the cube in their own way for this. In the window with the letters, in the settings and above a cheat sheet, the learner can choose the colours on top and in front (`src/ui/hold.js`). The letters and the moves belong to the places, so they stay the same, and only the colours change: on the 3D cube (`setSideColours`), on the drawn pictures, and in the texts. The texts are all written for yellow on top and green in front, and `src/localization/holdWords.js` puts the other names in, with the right endings in French and Arabic. In French, a feminine “jaune”, “rouge” or “orange” needs `\u2060` after it, as only the text knows that. The titles name no colours. `holdWords.test.js` tries all 24 ways with every text. The other lessons are always the same, as they are about certain colours, such as the white cross.

With the T method, `letterKind` is `tCorners` or `bothT`. The edges are the same as before, and the corners only have another start and other moves (`BLIND_WAYS.tCorners`). `blindT.test.js` checks that no turn before the swap moves the buffer or the two edges that the T perm also swaps.

With M2, `letterKind` is `m2` or `bothM2`. The letters are the same, and only the start of `LETTER_SETS.m2` is another one. After an odd number of letters, the middle layer is turned over, so `getLetterMoves` also needs to know how many letters came before. The exercises for the edges alone always have an even number. When the learner asks for help between two letters, the solver finds out from the corners how the cube is held, as the centres can be turned over then.

For a 4×4, `letterKind` is `halves` or `centres`. A wing can never be turned over in its place, so only one of its stickers has a letter: the one on the second half of the edge, going round the side like a clock. `halfEdges.js` finds it, and reads all of them from the colours. `blindBigSolver.js` solves them. After a wrong turn, it leads back to where the learner was still right. These lessons have keys for one inner layer alone, such as `2R`, and a swipe turns only the layer under the finger. In a step with moves, `places` has the letters whose pieces light up. For the centres, `LETTER_SETS.centres` only knows which colour is at each place (`hasOnlyColours`), so several letters can be right.

For a whole 4×4, `letterKind` is `big`, and for a whole 5×5 it is `huge`. `KINDS_OF_WHOLE` in `blindLetters.js` lists which letters each kind of whole cube has, in the order in which they are solved. Every place of a big cube has the kind of its piece (`getKindOfPart` in `bigCube.js`). While the letters of one kind are solved, all the other pieces stay as they were, and that is how the solver finds out where the learner is.

The pairs of 3-style are in `cornerPairs.js` and `edgePairs.js`, written like cubers do: `[U2, R' D R]` is the turn and the fetch, and `F: […]` has a move before. `blindPairs.js` makes the moves from that, and the other way round of a pair is the same with its parts exchanged. `blindPairLessons.js` and `blindEdgePairLessons.js` have the lessons, with what they share in `pairSteps.js`. `blindPairs.test.js` and `blindEdgePairs.test.js` check that every pair works and that the texts are true. Unlike the others, the solver can go on in the middle of an algorithm: from the cube of the start it finds out how far the learner is.

## Keeping the progress safe

**Clear progress** on the **Me** tab removes everything that the learner did, and where they stopped. The app then greets them like at the first visit.

A new phone or a cleared browser does not have your progress, and some browsers clear it by themselves when you have not opened the app for a while. So the **Me** tab has two buttons:

- **Save my progress** puts it in a small file, such as `rubiks-cube-2026-12-24.json`. It has the ticks and trophies of the lessons, the algorithms and reviews of the trainer, the times of the timer, the days of practice and the colours of your own cube. The settings, such as the language, stay with the device. The file goes to your downloads and is not sent to anybody.
- **Bring it back** adds a file to what is already there. Nothing gets lost: a step that is done in one of them is done, the better time counts, and the same file can be brought back twice.

The settings are in the file too. A device that already has a choice of its own keeps it. The same backup can also go to the Google Drive of the user: see [Backups in Google Drive](drive.md).

If the browser cannot save something, such as when the storage of the phone is full, everything stays in memory until the app is closed (`src/storage/savedState.js`). A message says so, with a button to save the progress in a file. The app tries again with the next change, and when the user comes back to it.

## Days of practice

An exercise, moves that were watched to the end, a case of the trainer or a solve with the timer make a day of practice. The Learn tab shows the number and the last seven days. It is not a streak that breaks: the number never goes down, and the words never say what was missed. After a long break they say that everything is still there. The browser only remembers the number and the last seven of these days (`src/storage/practiceDays.js`).

## Files

| File                                  | Contents                                                          |
| ------------------------------------- | ----------------------------------------------------------------- |
| `src/lessons/lessons.js`              | The steps: cubes, moves and practice cases                        |
| `src/localization/words.js`           | The languages, and the words of the one that is used              |
| `src/localization/en/en.js`           | All the English words                                             |
| `src/localization/fr/fr.js`, `ar.js`  | The same in French and Arabic. Each has its own `Mini`, `Big` …   |
| `src/localization/fr/frenchSigns.js`  | Puts the right spaces and apostrophes in the French words         |
| `src/localization/en/enWholeTop.js`   | The words of Level 4, which belong to `en.js`                     |
| `src/localization/en/enFullPairs.js`  | The words of the extra level with the pairs (full F2L)            |
| `src/localization/en/enCorners.js`    | The words of the extra level with the corners (COLL)              |
| `src/localization/en/enWinter.js`     | The words of the extra level with the last pair                   |
| `src/localization/en/enHand.js`       | The words of the extra level for one hand                         |
| `src/localization/en/enMini.js`       | The words of the 2×2, which belong to `en.js`                     |
| `src/solvers/wholeTop.js`             | The algorithms of Level 4, split into their parts                 |
| `src/solvers/fullPairs.js`            | The algorithms of all the pairs, split into their parts           |
| `src/solvers/topCorners.js`           | The same for the corners of COLL                                  |
| `src/solvers/winterTop.js`            | The same for the last pair (Winter Variation)                     |
| `src/solvers/oneHand.js`              | The algorithms for one hand (OH)                                  |
| `src/solvers/handSolver.js`           | Solves a cube with them, and holds it right for each pair         |
| `src/lessons/handLessons.js`          | The lessons for one hand                                          |
| `src/lessons/realNames.js`            | What cubers call the methods and their parts                      |
| `src/solvers/stages.js`               | The stages of each method, and how to tell if one is done         |
| `src/solvers/algorithms.js`           | The algorithms that the lessons and the solvers use               |
| `src/lessons/memory.js`               | How far a learner got with an algorithm from memory               |
| `src/cube/MemoryRow.jsx`              | Shows that, with an empty place for each move                     |
| `src/lessons/progress.js`             | What the browser remembers                                        |
| `src/solvers/beginnerSolver.js`       | Solves any cube like Level 1, and says why for each part          |
| `src/solvers/fastSolver.js`           | The same for Level 2 to Level 4 and the extra levels              |
| `src/solvers/miniSolver.js`           | Both ways to solve a 2×2, with the reasons                        |
| `src/solvers/miniShortest.js`         | The shortest solution of a 2×2                                    |
| `src/localization/en/enBig.js`        | The words of the 4×4, which belong to `en.js`                     |
| `src/localization/en/enYau.js`        | The words of the faster 4×4, which belong to `en.js`              |
| `src/localization/en/enHuge.js`       | The words of the 5×5, which belong to `en.js`                     |
| `src/localization/en/enHugeYau.js`    | The words of the faster 5×5, which belong to `en.js`              |
| `src/localization/en/enBlind.js`      | The words of the blindfolded course, which belong to `en.js`      |
| `src/solvers/blindLetters.js`         | The letters of the stickers, and how to follow them               |
| `src/solvers/blindSolver.js`          | Solves corners, edges or a whole 3×3, letter by letter            |
| `src/solvers/halfEdges.js`            | Which wings of a big cube have which letter                       |
| `src/solvers/cornerPieces.js`         | Reads the corners of a big cube, and the middle edges of a 5×5    |
| `src/solvers/centrePieces.js`         | Which colour is at the place of each centre letter                |
| `src/solvers/blindBigSolver.js`       | Solves a 4×4 or a 5×5 letter by letter, or only one kind of piece |
| `src/lessons/blindCases.js`           | Makes the cubes for the exercises with letters                    |
| `src/features/blind/LetterTask.jsx`   | The exercises where the learner writes letters                    |
| `src/features/blind/blindWords.js`    | The words that are different for the edges or a whole 3×3         |
| `src/features/blind/WholeTask.jsx`    | Both lists of letters of a whole 3×3, from memory                 |
| `src/features/blind/SwapButtons.jsx`  | The buttons that make a whole algorithm                           |
| `src/features/blind/LetterMap.jsx`    | The button "Letters", which shows all of them                     |
| `src/cube/stickerLetters.js`          | Puts the letters on the stickers of the 3D cube                   |
| `src/solvers/bigCube.js`              | What counts as a finished centre or edge on a big cube            |
| `src/solvers/bigCentres.js`           | Builds the centres of both big cubes                              |
| `src/solvers/hugeSolver.js`           | Solves a 5×5, with the reasons                                    |
| `src/solvers/bigSolver.js`            | Solves a 4×4, with the reasons                                    |
| `src/solvers/yauSolver.js`            | Solves a 4×4 the faster way, with the reasons                     |
| `src/solvers/hugeYauSolver.js`        | Solves a 5×5 the faster way, with the reasons                     |
| `src/solvers/yauTools.js`             | What both faster solvers of the big cubes share                   |
| `src/solvers/whiteEdges.js`           | How the white edges of a big cube fit together                    |
| `src/lessons/focus.js`                | Finds the pieces that a part of a solution is about               |
| `src/lessons/nextMove.js`             | Finds the next move for a hint, also after a wrong one            |
| `src/lessons/viewSide.js`             | Picks the side from which the cube is seen best                   |
| `src/solvers/shortCross.js`           | The white cross in the fewest moves                               |
| `src/localization/markWords.js`       | Finds the colours and the words to learn in a text                |
| `src/lessons/questions.js`            | The questions: which cube they need, and what is right            |
| `src/lessons/questionCase.js`         | Makes a cube for a question                                       |
| `src/localization/en/enQuestions.js`  | The words of the questions, which belong to `en.js`               |
| `src/features/lessons/useDemo.js`     | Plays short moves over and over                                   |
| `src/cube/useQuestion.js`             | Remembers the answer, and lights up the pieces                    |
| `src/cube/QuestionBox.jsx`            | Shows the question and what to know about the answer              |
| `src/cube/taps.js`                    | Tells a tap on the cube from a drag                               |
| `src/features/lessons/PauseMeter.jsx` | Counts the moves and measures the longest pause                   |

## Add a step

1. Add the step to its lesson in `src/lessons/lessons.js`. `moves` is a list of parts to watch, `cases` is a list of algorithms to practise, and `mixedStage` starts from a random cube where only the earlier stages are done. `showPauses` tells the user how long they stopped between two moves. The app finds the pieces to light up by itself, among the stickers of `shown`. If it lights up the wrong ones, list the right ones in `focus`, or leave it empty (`[]`) for a step that solves nothing. `isDemo` plays the moves over and over, which is good for one or a few moves. On the last layer the camera shows all sides before the first part; `lookRound` lists other parts for that. `views` says where to look from in each part, and `tour` how the camera moves in a step without moves. The comment at the top of the file explains them all.
2. Add its words to `src/localization/en/en.js`, and to the other languages, under the same ids. Write moves between backticks. A step with `moves` needs one note for each part.
3. For a step with questions, list their ids in `questions`. The questions themselves are in `src/lessons/questions.js`: which cube they need, and which pieces are right. Their words are in `src/localization/en/enQuestions.js`, and in the same file of the other languages.
4. Run `npm test`. The tests check that every step has words, that its moves reach the goal, and that what the lessons say about the cube is true.

## How the 2×2 works

A 2×2 is a 3×3 of which only the corners count. So it uses the same moves, stages and solvers, and only the corners are drawn. The edges and the centres still exist in the data, but nothing may depend on them: `R L'` only turns the whole 2×2, while it scrambles the edges and the centres. `placeCentres` in `stages.js` puts the centres where they belong around one corner, and then the rest works like on a 3×3.

`PUZZLE_LEVELS` in `lessons.js` says which levels belong to which cube, and `EXTRA_LEVELS` which ones a cube is finished without.

## How the 4×4 and the 5×5 work

In the code, `big` is the 4×4 and `huge` is the 5×5. Their moves are in `src/logic/bigMoves.js`, with the same functions as those of the 3×3. Several of their pieces look the same, so the stages do not ask where a piece is. They look at the colours of all the places instead, which `readColours` gives as one text. When the edges are paired, `viewAsThree` in `bigCube.js` describes the cube as a 3×3, and all the stages of Level 1 work.

There are more layers than buttons that fit on a phone. So `BIG_LAYERS` in `lessons.js` says which ones each stage needs.

## Add a pack

1. Choose algorithms that have something in common, so that there is little to remember. [SpeedCubeDB](https://speedcubedb.com/a/3x3) and, in French, [Francocube](https://www.francocube.com/) are good places to compare them.
2. Add them to `LAST_PIECES` in `src/solvers/algorithms.js`. The solver, the trainer and the random cubes then use them too.
3. Add the pack to `PACKS` and `LESSONS` in `src/lessons/lessons.js`, its words to `src/localization/en/en.js`, and the names of the cases to `trainer.cases`. The help in a pack only uses the algorithms up to that pack.
4. Write your own words, and add a test for what they say about the cube.

The packs of Level 4 are in `TOP_PACKS` in `src/solvers/wholeTop.js`. Their words need less, because each case has one description that the lesson, the solver and the trainer share. `wholeTop.test.js` checks that each description fits its case and no other one, out of all 215 ways the top can look. The packs of COLL work the same way, with `CORNER_PACKS` in `src/solvers/topCorners.js`, `enCorners.js` and `topCorners.test.js`. An algorithm for them must keep the yellow cross. Those of the last pair are `WINTER_PACKS` in `src/solvers/winterTop.js`. There, the name of a case says where its three corners show yellow, and its title and description are made from the name.

The packs of the pairs are `PAIR_PACKS` in `src/solvers/fullPairs.js`. The name of a case says where the corner shows white, where the edge is, and how their colours on top compare. `fullPairs.test.js` reads that name from the cube again, and checks that the 41 cases are all that there are, that each algorithm leaves the other pairs alone, and that what the words say about an algorithm is true.

The algorithms for one hand are in `src/solvers/oneHand.js`, under the names of the same cases in Level 2 to Level 4, although some are held in another way. For a pair, the solver turns the whole cube so that the colour on the side of the edge is on the right. Then the place is in front or at the back on the right, and `R` and `U` are enough. `oneHand.test.js` checks this for all the cases of a pair from every side, that no algorithm needs `M`, `L` or `B`, and that every case with one of them has a replacement. `hand.test.js` checks what the words say.

Both sites have their own texts and licences, so only link to them. Francocube asks everything that uses its texts to have the same licence (CC BY-SA), which this project does not have.

## Languages

The app is in English, French and Arabic. Everything outside of `src/lessons` gets its words from `src/localization/words.js`, which only loads the language that is used. It starts with the language of the browser, and the button at the top of the menu changes it.

To add a language:

1. Copy `en.js` and the other files in its folder, and translate the values. Moves stay the same, between backticks. `ar.js` and its files, for example, are the Arabic ones.
2. Add the names of the colours and the words to learn to `markWords.js`, with all their forms.
3. Add it to `LANGUAGES` in `words.js`. A language that is written from right to left needs `isRightToLeft`, which turns the whole layout around. Moves, times and the cube stay as they are, because they have their own `dir="ltr"`.
4. Run `npm test`. `words.test.js` checks that no text is missing or still in English, and that every text has the same moves and numbers as the English one.

When you change an English text, change it in the other languages too. The tests only notice when a text, a move or a number is missing, not when the meaning is different.

## Cheat sheets

**Cheat sheets to print**, in the card of a puzzle on the Learn tab, opens the sheets of that puzzle, starting with the one of the level where the learner is. The list at the top has the others, and the button beside it prints the sheet or saves it as a PDF. All pages fit on A4 and on letter paper, in all languages. On a phone, they adapt to the screen.

| Sheet                             | Pages | What is on it                                             |
| --------------------------------- | ----- | --------------------------------------------------------- |
| 3×3, Level 1                      | 2     | The whole beginner method                                 |
| 3×3, Level 2                      | 2     | Cross and pairs, then 2-look OLL and PLL                  |
| 3×3, Level 3                      | 2     | The 21 PLL cases                                          |
| 3×3, Level 4                      | 3     | The 57 OLL cases                                          |
| 3×3, extra: pairs                 | 2     | The 41 cases of a pair (full F2L)                         |
| 3×3, extra: corners               | 2     | COLL                                                      |
| 3×3, extra: last pair             | 2     | Winter Variation                                          |
| 3×3, extra: one hand              | 1     | What is different with one hand (OH)                      |
| 2×2, Level 1                      | 1     | The whole beginner method                                 |
| 2×2, faster                       | 1     | Ortega                                                    |
| Pyramid (Pyraminx)                | 1     | The whole beginner method                                 |
| Pyramid, faster                   | 1     | The five cases of the last three edges (L3E)              |
| Skewb                             | 2     | The whole beginner method                                 |
| Skewb, faster                     | 1     | The yellow corners, and the last five centres (L5C)       |
| Square-1                          | 2     | The whole beginner method                                 |
| Square-1, faster                  | 1     | The corners and edges of both layers at once (EO, CP, EP) |
| Megaminx                          | 3     | The whole beginner method                                 |
| Megaminx, faster                  | 3     | Pairs, and the cases of the grey side                     |
| 4×4, beginner                     | 2     | Centres, edges, and the two cases a 3×3 never has         |
| 4×4, faster                       | 2     | Yau                                                       |
| 5×5, beginner                     | 2     | Centres, edges, and the cases of the last edges           |
| 5×5, faster                       | 2     | Yau                                                       |
| 2×2 blindfolded                   | 1     | The plan, the letters, and the turns for each             |
| 3×3 blindfolded                   | 1     | The same for corners and edges (Old Pochmann)             |
| 3×3 blindfolded, T method         | 1     | The same with the T perm for everything                   |
| 3×3 blindfolded, M2               | 1     | The same with M2 for the edges                            |
| 3×3 blindfolded, 3-style: corners | 2     | How it works, and all pairs of corners                    |
| 3×3 blindfolded, 3-style: edges   | 2     | The same for the edges                                    |
| 4×4 blindfolded                   | 2     | The same for centres, wings and corners                   |
| 5×5 blindfolded                   | 3     | The same for all five kinds of pieces                     |

The sheet of Level 1 shows the whole beginner method on two pages: the first two layers, and the last layer. It is made for somebody who sits alone with a real cube. The first page starts with what the letters mean, in pictures. Each stage shows how the cube looks when it is done, its cases, the main moves with the brackets and colours of the lessons, how often to make them, and a few points to remember. They always say whether to turn the whole cube or only the top, and a ✓ marks the pieces that are already correct. It is one sheet of paper with two sides, so a coach can hand it out.

The sheet of the pyramid has all four stages on one page. Its pictures show the pyramid from above, so that all the stickers that count are in sight at once, and nothing has to fold out.

The sheet of the Skewb has the white side on its first page, and the yellow corners and the centres on the second. Nothing folds out there either, as the words say where white is when no picture can show it. An arrow shows where a centre goes.

The sheet of the Square-1 goes from any shape to a cube on its first page, and has the colours on the second. Its pictures are the flat ones of the lessons, with both layers side by side, so nothing is hidden. The pieces that change places have a rim.

The sheets of the Megaminx have three pages each. The beginner one goes up to the edges above the white side, then from the five sides to the last layer, and has the grey side on the last page. Its pictures are drawn in space, from where the gap can be seen, and those of the last layer from above.

The beginner sheets of the 2×2, the 4×4 and the 5×5 work in the same way. Those of the big cubes expect that the reader can solve a 3×3, so they only explain the letters that are new. The faster ones start after the first two centres, which are solved as before.

The blindfolded sheets have the plan from the first letter to the last turn, the cube folded open with all its letters, and a table for each kind of piece: which turns go there, the swap, and what comes after an odd number of letters. The sheets for 3-style have all the 378 pairs of corners and the 440 of edges, on two sheets, as most people learn one of them at a time. The other way round, a pair is the same with its parts exchanged, so each algorithm is there once, under the letter that comes first in the alphabet. A letter that is left at the end needs the M2 sheet.

A picture opens a hidden side like the page of a book when a piece that has to move shows fewer than two of its colours otherwise. Only the sticker that is missing folds out, right beside its piece, and on a big cube the other coloured parts of its edge. Centres and solved pieces stay hidden, as everybody knows them. What the text or the picture tells already stays closed, so most pictures are simple cubes.

The others are lists of cases, in the order of their lessons: the picture, the name, the moves, and a box to tick on paper. Above them is only what is needed to use them: when, how to read the pictures, and what the letters mean.

- `src/features/sheet/sheetStages.js` has the cases, and says which stages are on which page. So a page always ends where a part of the method ends. Most cubes come from the steps of the lessons, and `sheetStages.test.js` checks that the moves do what the sheet says.
- `src/features/sheet/otherStages.js` has the same for the other sizes, `yauStages.js` for the faster way of the big ones, and `fastStages.js` for the first page of Level 2, with `otherStages.test.js`.
- `src/features/sheet/pyramidStages.js` has the same for the pyramid, with `pyramidStages.test.js`. The pictures are those of `src/puzzles/pyramid/PyramidPicture.jsx`.
- `src/features/sheet/skewbStages.js` has the same for the Skewb, with `skewbStages.test.js`. `src/puzzles/skewb/drawSkewb.js` finds out what is in sight, and `SkewbPicture.jsx` draws it. `src/ui/Arrow.jsx` is for both puzzles.
- `src/features/sheet/square1Stages.js` has the same for the Square-1, with `square1Stages.test.js`. The pictures are those of `src/puzzles/square1/Square1Picture.jsx`, and `Square1Key.jsx` explains the numbers and the slash.
- `src/features/sheet/minxStages.js` has the same for the Megaminx, with `minxStages.test.js`. `src/puzzles/megaminx/drawMinx.js` and `MinxPicture.jsx` draw it, and `MinxKey.jsx` explains the letters of its sides.
- `src/features/sheet/openSides.js` says which pictures open which hidden sides. `drawCube.js` finds the stickers that matter there, and `sheets.test.js` checks that no side is open for nothing.
- `src/features/sheet/letterSheets.js` has the blindfolded sheets. The turns are those of `src/solvers/blindSolver.js`, the pairs those of `blindPairs.js`, and `letterSheets.test.js` solves cubes with nothing but what is on the sheets. `LetterPage.jsx` shows them.
- `src/features/sheet/sheets.js` has all the sheets, and says which lessons of a list are on which page. The cases come from the [trainer](trainer.md), so a new case there only needs its lesson on a page. `CaseList.jsx` shows them.
- `src/ui/drawCube.js` draws a cube with flat shapes, so that it stays sharp on paper. `src/ui/CubePicture.jsx` shows it, also in the list of the trainer. The last layer uses the flat picture of the lessons (`src/ui/FlatFigure.jsx`).
- The words are in `src/localization/en/enSheet.js` and the same files of the other languages.
- `Sheet.styles.js` gives the pages their shape on a wide screen and on paper. After longer words, print it as a PDF and check that there are not more pages.
