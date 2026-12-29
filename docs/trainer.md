# Algorithm trainer

[← Back to the README](../README.md)

The trainer is on the **Practise** tab. Choose a cube from 2x2 to 5x5, the pyramid (Pyraminx), the Skewb, the Square-1 or the Megaminx. It shows a random case, and you solve it on the cube by swiping or with the buttons.

## Which cases

| Cube     | Cases | What they are                                                                                                                                            |
| -------- | ----- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 3x3      | 200   | The pairs and the last layer, as [Level 2 to Level 4 and the extra levels](lessons.md) teach them                                                        |
| 2x2      | 12    | Both stages of the faster method after the first face                                                                                                    |
| 4x4      | 5     | The last two edges, a flipped edge and two swapped edges                                                                                                 |
| 5x5      | 11    | The last centre pieces, the last edges, and the end of the cube without a middle layer                                                                   |
| Pyraminx | 5     | The last three edges in one go, as [Level 2](lessons.md#how-the-pyramid-works) teaches it                                                                |
| Skewb    | 7     | The yellow corners and the last five centres, as [Level 2](lessons.md#how-the-skewb-works) teaches them                                                  |
| Square-1 | 9     | The white edges, and the corners and edges of both layers, as [Level 2](lessons.md#how-the-square-1-works) teaches them                                  |
| Megaminx | 22    | The grey side: its corners get grey on top, and then the corners and the edges change places, as [Level 2](lessons.md#how-the-megaminx-works) teaches it |

The big cubes only have what is special about them. Their last layer is the same as on the 3x3, so train that there.

Choose the ones to train under **Choose the cases**, one by one or a whole pack at once. Until you choose, it trains the cases that you have seen in the lessons, or the first pack if you have not seen any. Each cube has its own choice.

Each case has a level from 0 to 4:

| What happens                                           | Level     |
| ------------------------------------------------------ | --------- |
| You solve it without help and without many extra turns | Goes up   |
| You solve it, but with more than 4 extra turns         | Stays     |
| You ask for help with **Show me**                      | Back to 0 |

A case at level 0 comes up 8 times as often as one at level 4. The same case never comes twice in a row, unless it is the only one.

## Time

The clock starts when the case appears, so it includes the time to recognise it. It ends with your last turn, not with its animation, and it stops while the app is in the background. Your best time only counts solves that make the level go up.

## Daily review

The **Learn** tab shows a card when there are cases to repeat. A case takes part when its lesson is practised, or when you have solved it in the trainer.

The seven algorithms of the beginner method take part too, from Level 1 on. They come as an exercise from memory, with the words of their lesson and without a clock. Solving one from memory in its lesson counts as the first review, so it comes back the next day. When Level 2 teaches something faster for the same stage, the old one stops coming back.

Each time you solve a case without help, it takes longer to come back: 1 day, then 3, 7, 14, 30 and 60 days. If you ask for help, it comes again on the same day and starts again at 1 day. Practising more on the same day does not change this. At most 5 cases are new on a day.

One review can have cases of several cubes. It stays with one cube as long as there is another case of it, then the cube on the screen changes. Going from a cube to the pyramid, the Skewb, the Square-1 or the Megaminx starts a new 3D picture.

Clearing your progress on the **Me** tab also clears the reviews.

## Pairs of letters

The pairs of 3-style, for solving blindfolded, have cards of their own: one for the 378 pairs of corners, and one for the 440 pairs of edges. Each is there as soon as the learner opens the first lesson about it. The pairs are chosen by their first letters, which are 18 or 20 pairs each. At most five of them are being learned at a time, the easy ones first: another one comes when a pair has reached level 2. They take part in the daily review like all the other cases, once they were solved in their trainer without help.

## Setup moves

For solving a 3x3 blindfolded, a card on the Practise tab trains the turns before and after the swap, one letter at a time. It is there as soon as the learner opens a lesson that explains the setup moves. There are three sets: the edges, the corners with the T method, and the corners with Old Pochmann. The learner makes the setup, one button makes the whole swap, and then the learner undoes the setup.

Any setup that works is right, not only the one of the lessons. `getSetupProgress` in `setupProgress.js` looks at the turns before the swap, and finds out whether the cube would be solved after undoing them. If not, the exercise says so right after the swap.

The letters with the shortest setups come first, with at most five new ones at a time, or only the letters that the learner chooses. The letter at the swap spot has no case, as it needs no setup. The letters have levels and take part in the daily review, in the same way as the pairs.

## Files

| File                                     | Contents                                          |
| ---------------------------------------- | ------------------------------------------------- |
| `src/features/trainer/trainerCases.js`   | The cases, and how the next one is picked         |
| `src/features/trainer/basicCases.js`     | The beginner algorithms, only for the review      |
| `src/features/trainer/bigIcon.js`        | The pictures of the cases of the big cubes        |
| `src/features/trainer/trainerResults.js` | What the browser remembers                        |
| `src/features/trainer/useTrainerView.js` | Which case is on the screen now                   |
| `src/features/trainer/TrainerPanel.jsx`  | The exercise next to the cube                     |
| `src/features/trainer/reviews.js`        | When each case comes back                         |
| `src/features/trainer/ReviewCard.jsx`    | The card on the Learn tab                         |
| `src/features/trainer/TrainerCard.jsx`   | The card on the Practise tab, to choose the cases |
| `src/features/trainer/PairCard.jsx`      | The cards for the pairs of letters                |
| `src/features/trainer/SetupCard.jsx`     | The card for the setup moves                      |
| `src/features/trainer/SetupSteps.jsx`    | The three parts of a letter, with the swap button |
