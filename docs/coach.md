# Coach mode

[← Back to the README](../README.md)

The app has pages for a coach and pages for a learner, so that nobody has to look past what is meant for the other one. Tap **I teach others** on the first card, or **Open the pages for coaches** on the Me tab. The way back is on the Me tab too. After the first time, there is also a button at the top of every tab, with a menu for both kinds of pages. Learners who never teach do not see it. Your own lessons and progress stay as they are.

## Ready-made sessions

The **Teach** tab has seven sessions for the 3x3, from the first look at a cube to a whole solve, three for the 2x2, four each for the pyramid (Pyraminx) and the Skewb, five for the Square-1, and six for the Megaminx. For people who can already solve one of these last four, there are two or three more about the faster way, and the 3x3 has one about all the cases of a pair (full F2L) and one about solving with one hand. Each one takes at most an hour and has one or two parts:

1. **Show it**: a few steps of the lessons, on the big screen.
2. **Everybody tries**: a task, on a real cube. It is on the big screen too, beside the cube that they want to reach and a clock.
3. **Look at each cube**: what to look for, or what to ask.
4. **If somebody is stuck**: what helps most.

Every Skewb of a class can have its colours in other places. The tasks only need white and yellow opposite each other.

The sessions about a faster way work in pairs: one makes a case on a solved puzzle, and the other one finds the algorithm for it. So nobody waits for the right case, and a mistake costs no time. The last one is about planning the start, and about an average of five solves (Ao5). Their button for the cheat sheet opens the one with the faster way.

For the Square-1, everybody should have the cheat sheet from the second session on, as nobody has to know its longer moves by heart.

A Megaminx takes much longer than a cube, so its sessions end after a part of it, and everybody can keep theirs as it is until the next time. The colours of some are in other places. That is fine too, as everybody compares with their own centres.

Read the plan before, or keep it on your phone during the session: a phone shows the plan, and a computer or a tablet also has the button **Show it to the class**. The times are only a start, as every class is different. `+1` and `−1` beside the clock change them.

## Any other lesson

**More for your class** shows every other lesson the same way, also about the bigger cubes and about solving blindfolded. It goes on where the class was.

## On the big screen

There is only what the class needs: a big cube, the title, one sentence at a time, and the moves. The words are big enough for the last row, and the longest ones get a bit smaller to fit.

## Keys

| Key                                                 | What it does                                                       |
| --------------------------------------------------- | ------------------------------------------------------------------ |
| `→`, `Page down`, `Enter`, or next on a remote      | The next sentence, then one move at a time, and then the next step |
| `←`, `Page up`, or back on a remote                 | The same way back                                                  |
| `Space`                                             | Plays all the moves of the step, or pauses. Starts the clock       |
| `↓` and `↑`                                         | Straight to the next or the previous step                          |
| `F5`, which some remotes send to start              | Fills the screen, or goes back to the window                       |
| Letters such as `R`, with `Shift` for the other way | Turn the cube, see the [step player](step-player.md)               |

**Questions**: the first press asks, and the class answers. Tap the piece that they say, or press again to light up the answer. One more press asks the next question.

**Exercises**: turn the cube with the mouse, a finger or the letters, or let somebody from the class do it. The light bulb shows which pieces come next, **Show me** solves it from there, and **Try another** scrambles a new one. Going on leads to the next step.

Nothing of this counts for you: no ticks, no days of practice, and your own lesson stays where it was.

## For developers

- `src/features/coach/coaching.js` remembers whether somebody is a coach. `src/App.jsx` has the tabs for both, and `RoleButton.jsx` is the menu to change between them.
- `src/features/coach/sessions.js` has the sessions, made of the steps of the lessons. Their words are in `src/localization/en/enCoach.js` and the same files of the other languages.
- `src/features/coach/coachSteps.js` decides where the next press leads to, and `useCoachKeys.js` has the keys.
- `CoachPanel.jsx` takes the place of `LessonPanel.jsx` beside the same cube. Both use `src/cube/useCaseOnCube.js` to show a case, and `src/features/lessons/LessonNavigation.jsx` to choose the lesson and the step.
- The words are those of the lessons, so a new lesson can be presented at once.
