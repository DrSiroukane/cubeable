# My own cube

[← Back to the README](../README.md)

On the **Solve** tab, **My own cube** takes the colours of a real cube and then shows how to solve it. It works from the 2×2 to the 5×5 and for the [pyramid](#a-pyramid), the [Skewb](#a-skewb), the [Square-1](#a-square-1) and the [Megaminx](#a-megaminx), with the usual colours: yellow opposite white, green opposite blue, orange opposite red.

The lessons of Level 1 lead there too: **Lost with your real cube?** opens it for a 3×3, a pyramid, a Skewb, a Square-1 or a Megaminx, and the way back goes to the same step of the lesson.

## Typing in the colours

The app asks for one side after the other: first around the cube, then the top and the bottom. For each side it says how to hold the cube. A tap on a colour fills the marked sticker and goes on to the next one. A tap on a sticker marks it, so that a mistake can be corrected. The number on each colour is how many of its stickers are left.

Around the big side, four coloured edges show which centres are next to it, so that the real cube can be held in the same way. **Turn this side** turns all its colours at once, for a side that was typed in while the cube was held in another way.

The small picture above shows all sides folded open. A tap on one of them goes there. The browser remembers the colours of each size.

A 3×3 and a 5×5 are held with their centres in fixed places. A 2×2 has no centres, and those of a 4×4 can move, so any side can be the front.

## A pyramid

Beside the cubes at the top is the Pyraminx. `OwnPyramid.jsx` says what `OwnBySides.jsx` needs to know to ask for its four sides: around it first, and then the bottom, which is drawn upside down, as somebody sees it who tips it up from the front.

Every centre stays at its corner. So the colour that a centre does not have belongs on the side opposite of that corner, and `pyramidFacelets.js` knows from the four centres which colour belongs where, however the pyramid is held. If yellow does not belong below, the app shows it held in the right way, and the first question says how. On some pyramids red and blue have changed places. That is seen from the centres too, and then the 3D pyramid and the words have them the other way round.

If some sides were held in another way or came in another order, the app tries them all and puts them right, but only if there is a single way that fits. A tip or a centre can never be twisted wrongly, so only an edge can be flipped, or two edges swapped, on a pyramid that was put together wrongly.

There is no camera for it yet.

## A Skewb

Next to it is the Skewb. `OwnSkewb.jsx` uses the same screen as the pyramid, with six sides in the same order as those of a cube. Its centres move, so any side can be the front, and **Turn this side** helps if one was typed in while the Skewb was held in another way.

`skewbFacelets.js` checks the colours. If all the pieces are there, `skewbSearch.js` knows whether turns can lead to that position. Four corners that are not next to each other always stay among themselves. So if somebody has twisted a corner by hand, only the four of the same kind can put it right, and the app marks them. If other colours are opposite each other than on the usual Skewb, the app says so, but it cannot solve such a Skewb yet.

Sides that were held in another way or that came in another order are put right as for the pyramid. There is no camera for it yet either.

## A Square-1

Then there is the Square-1. It has no six sides with fixed places, so `OwnSquare1.jsx` does not ask for colours but for the 16 pieces, one after the other: first the upper layer from above, beginning at the cut in front, and then the lower one from below. Each piece can only be chosen once, and a corner only where it does not lie over the cut. Then the app asks if the middle layer is straight. The words say how to hold it, with the small red part of the middle layer in front on the left.

Turns can lead to every order of the pieces, so nothing can be wrong in itself, only different from the real one. To correct a piece, tap it in the picture and then the one that belongs there. The two change places.

`square1Entry.js` keeps the pieces where the other puzzles keep their stickers, and finds the moves that lead there. There is no camera for it.

## A Megaminx

The last choice at the top is the Megaminx. `OwnMinx.jsx` uses the same screen as the pyramid, with twelve sides and twelve colours: grey on top, the five sides around it, the five below, and white. The centres never move, so they have their colours from the start, and the words say which side to turn to next, with grey on top or white at the bottom.

`minxFacelets.js` checks the colours, in the order in which somebody can correct them best: too many stickers of one colour, a piece that no Megaminx has, or one that is there twice. If all the pieces are there, it looks at what no turn can do: a single twisted corner, a single flipped edge, or two pieces that have changed places. The colours are those of competitions. If the centres of a real one are in other places, the app cannot solve it yet. There is no camera for it either.

## With the camera

**Camera** fills in the same sides in the same order. It begins again with the first side, so the app asks first if there are colours already. The user holds a side in the square on the screen, and dots show which colours the app sees. The pictures stay on the device: `CameraScan.jsx` only keeps the average colour of each sticker, and only until the camera is closed.

In the light of a lamp, red, orange and yellow look alike, and white looks yellow. So `cameraColours.js` does not compare a sticker with fixed colours. Light changes all the colours in the same way, and a cube has nine stickers of each colour, or four on a 2×2, sixteen on a 4×4 and twenty-five on a 5×5. So their average says how the light changed them. A shadow, for example of the phone, does not matter, because only red, green and blue of the same sticker are compared with each other. Then every colour is given to as many stickers as there must be. Many newer cubes have a light green, close to yellow, and a pale blue, so until all the sides are there the app also tries these and keeps what fits best. On a 3×3 and a 5×5, the middle of each side is known too, because the app asks for one side after the other.

If the picture is still the same as for the side before, or if its centre has another colour, the app asks first before it takes it.

A phone that is held close to the cube puts it in its own shadow, and cannot see it sharply. So the camera on the back of a phone starts with a zoom of 2x, and the phone can be twice as far away. The buttons at the top change that. The zoom only takes a smaller part of the picture, so it works with every camera, and the app asks for a large picture.

One hand holds the cube, and the other one the phone. So the button to take a picture is large, and right below the picture on the right, where the thumb is, in every language. The arrows beside it move it to the left for the other hand, and `src/features/own/hand.js` remembers that. On a phone held sideways it is on the right of the picture.

### Holding every side the right way up

A side can have all the right colours and still not fit, because it was held turned. So the coloured edges are around the picture of the camera too, with words on the one on top, such as "Yellow on top".

People still hold it in another way, for example when the cube lies on a table. After the last side, `straighten` tries all 4,096 ways to turn the six sides. It keeps the one where the fewest pieces are impossible, and the screen says which sides were turned. For a well scrambled cube there is nearly always only one way, even if the camera got one or two colours wrong, or about four on a big cube. A cube with only a few turns can fit in several ways, so the user still compares the cube. **Solve it** tries the same for colours that were typed in.

### Sides in another order

A 2×2 and a 4×4 have no fixed centres, so nothing on a side says where it belongs, and it is easy to forget which side comes next. So any side can be shown that is still missing. If the sides do not fit in the order in which the app asked for them, `putTogether` tries the other places too. It adds one side after the other and stops as soon as three sides meet in a corner that does not exist, so it needs only a moment for all 122,880 ways. The first side always stays in front.

This finds the right order of nearly every 4×4, also with about three wrong colours. A 2×2 has fewer pieces, and about 6 of 100 also fit in another order. So the user compares the cube, and **Swap sides** changes the places of two sides by hand. The two sides get the numbers 1 and 2, which move with them. Both look the same as before in the pictures, but if turning them makes the whole cube right, the app does that too.

If a side looks like one that was shown before, however it is held, the app says so.

### Comparing the whole cube

Then two pictures show the cube from two corners, one with yellow on top and one with white on top. Together they have all six sides. The user holds the real cube in the same way and compares. Flat sides cannot show that one of them is turned, but here it does not fit to its neighbours. A tap on a side opens it to correct it, and **Compare** comes back to the pictures.

### Colours that are still wrong

A sticker looks white where light shines on it. So `readSide` looks for a part that is brighter and paler than the rest of the same sticker, and then only reads the part beside it. If the light covers the whole sticker, no colour is left to read. That is why the screen tells the user to tilt the cube a little if a dot shows the wrong colour.

It can still be wrong. So the user compares the cube afterwards, and corrects it as if it was typed in. Without a camera, or without the permission for it, typing works as before.

## When something does not fit

Before solving, `findProblem` checks the colours, in this order:

1. Every sticker has a colour.
2. No colour is there too often.
3. Every piece exists. White and yellow, for example, are never on the same piece.
4. No piece is there twice.
5. Turns can reach this cube: no corner is twisted, no edge is flipped, and no two pieces have changed places.

The app marks the stickers and says what to compare. For a 2×2 and a 4×4, only a twisted corner is impossible. Each edge of a 4×4 has two pieces with the same colours, but clockwise around the corner next to it, each of them has these colours in another order. So the app can tell them apart. A 5×5 has a middle between them. Its corners and these middles follow the same rules as a 3×3, and its other pieces can be anywhere.

The last check only fails for a mistake in the colours, or for a cube that somebody has twisted or put together wrongly. So the text says how to put that right too.

## The solution

The [computer solver](solving.md#the-computer-solver) finds a solution first. Its moves backwards scramble a solved cube in the same way, and the [step player](step-player.md) starts from there. So every method of the app works on this cube, and the beginner method with its reasons comes first.

For a 4×4 and a 5×5, the faster method of the lessons finds the way back, because it needs no tables. That takes a moment and has some hundred moves, which nobody has to make.

For a 2×2, the corner at the back, on the left and at the bottom tells which colours the missing centres would have. The solver also needs edges, so it gets solved ones, with two of them swapped if the corners need that.

## With the real cube in the hand

The app cannot see the real cube. So it stops after every eight turns or more, always at the end of a part, and asks "Does yours look like this?". There, all the colours can be seen. The computer method stops after every five turns.

If yours looks different, the app first says how to hold it, and offers to play the last moves again. If that does not help, the user taps in the side in front, but only until the app has seen enough. On a 5×5, about 15 of its 25 stickers often tell it all. `findSlips` then tries every way to make one mistake since the last check: a move that was left out, made twice, or made in another way, and also a few moves together. It keeps those that give the colours that the user sees. One side is enough in about two of three cases, and two sides nearly always. Then it shows that cube and says what probably happened, such as "It seems that you made `R2` instead of `R`". The way back becomes a part of the solution.

It works in the same way for a pyramid. There, a tip often turns alone, or by accident, so the tips are tried too. Any of its three upright sides can be the front, so the app looks for the colours in all three ways to hold it.

It works for a 4×4 and a 5×5 as well. There it is easy to take too few or too many layers, so `R`, `2R`, `r` and, on a 5×5, `3r` are tried instead of each other. Nothing says for sure how a 4×4 is held. So after a forgotten turn of the whole cube, the app looks for it as it was, and as the one on the screen is held.

`src/features/own/slipRules.js` says what is different for each of these puzzles. For more than one mistake, and for a 2×2, a Skewb, a Square-1 or a Megaminx, the user shows all sides to the camera or types in the colours again. As soon as the centres of a 4×4 are done, each check says which colours belong in front and on top. On a 5×5 it always does.

At every check, the browser saves how far the cube is. After a phone call, the solution goes on from there.

## Files

| File                                     | What it does                                                     |
| ---------------------------------------- | ---------------------------------------------------------------- |
| `src/features/own/facelets.js`           | The stickers, the checks, and the 2×2 as a 3×3                   |
| `src/features/own/ownCube.js`            | What the browser remembers, and the moves that scramble the cube |
| `src/features/own/OwnCubeScreen.jsx`     | The screen for the colours                                       |
| `src/features/own/CameraScan.jsx`        | The camera, side after side                                      |
| `src/features/own/HoldFrame.jsx`         | The coloured edges that show how to hold a side                  |
| `src/features/own/CornerPictures.jsx`    | The cube from two corners, to compare it                         |
| `src/features/own/cornerSides.js`        | Which stickers are where in those pictures                       |
| `src/features/own/straighten.js`         | Turns the sides that were held in another way                    |
| `src/features/own/arrange.js`            | Moves the sides that were shown in another order                 |
| `src/features/own/useCamera.js`          | Turns the camera on and off                                      |
| `src/features/own/cameraColours.js`      | Names the colours that the camera sees                           |
| `src/cube/checks.js`                     | Where to stop and compare                                        |
| `src/features/own/slips.js`              | Finds the mistake, and the way back                              |
| `src/features/own/slipRules.js`          | What it has to know about each puzzle                            |
| `src/features/own/useRealCube.js`        | What is asked, and what the answers do                           |
| `src/features/own/RealCubeCheck.jsx`     | The questions                                                    |
| `src/features/own/OwnBySides.jsx`        | The screen for the colours of a pyramid, a Skewb or a Megaminx   |
| `src/features/own/BigSide.jsx`           | One of its sides, to tap each sticker                            |
| `src/features/own/OwnSkewb.jsx`          | What it needs to know about a Skewb                              |
| `src/puzzles/skewb/skewbFacelets.js`     | Its stickers, the checks, and the moves that scramble it         |
| `src/features/own/OwnMinx.jsx`           | What it needs to know about a Megaminx                           |
| `src/puzzles/megaminx/minxFacelets.js`   | Its stickers, the checks, and the moves that scramble it         |
| `src/features/own/OwnSquare1.jsx`        | The screen for the pieces of a Square-1                          |
| `src/puzzles/square1/square1Entry.js`    | Its pieces one by one, and the moves that scramble it            |
| `src/features/own/OwnPyramid.jsx`        | The same screen for a pyramid                                    |
| `src/features/own/pyramidSides.js`       | What it needs to know about a pyramid                            |
| `src/puzzles/pyramid/pyramidFacelets.js` | Its stickers, the checks, and the moves that scramble it         |
