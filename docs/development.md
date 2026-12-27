# Development

[← Back to the README](../README.md)

You need the Node.js version in `.nvmrc`.

| Command           | What it does                               |
| ----------------- | ------------------------------------------ |
| `npm ci`          | Install the dependencies                   |
| `npm run dev`     | Start the app and reload it on each change |
| `npm test`        | Run all the tests                          |
| `npm run lint`    | Check the code and its formatting          |
| `npm run build`   | Build the app into `dist`                  |
| `npm run preview` | Look at the built app                      |

## Structure

| Path                                     | Contents                                                                                            |
| ---------------------------------------- | --------------------------------------------------------------------------------------------------- |
| `src/three-app.js`                       | The 3D cube: drawing, animation and turning                                                         |
| `src/logic/`                             | The cube as data: pieces, moves, notation, solver and player                                        |
| `src/cube/swipe.js`                      | Turns a swipe over the cube into a move                                                             |
| `src/lessons/`                           | What the [lessons](lessons.md) teach, and the progress of the learner                               |
| `src/solvers/`                           | The ways to solve the cubes, with their reasons and algorithms                                      |
| `src/localization/`                      | All words, in a folder for each language                                                            |
| `src/puzzles/pyramid/`                   | The [pyramid](lessons.md#how-the-pyramid-works): moves, shape and lessons                           |
| `src/puzzles/skewb/`                     | The [Skewb](lessons.md#how-the-skewb-works): moves, shape and lessons                               |
| `src/puzzles/square1/`                   | The [Square-1](lessons.md#how-the-square-1-works), in the same way                                  |
| `src/cube/`                              | What the screens with a cube share: turning, the player, arrows, light, keys and sound              |
| `src/puzzles/`                           | What the app knows about each puzzle, see [below](#adding-a-puzzle)                                 |
| `src/trainer/`                           | The [algorithm trainer](trainer.md)                                                                 |
| `src/own/`                               | [My own cube](own-cube.md): its colours, and if they can be right                                   |
| `src/ui/`                                | Shared parts of the screens: bars, pickers, texts, colours, the layout and the signs of the colours |
| `src/timer/`                             | The [solve timer](timer.md) for a real cube                                                         |
| `src/coach/`                             | [Coach mode](coach.md), which shows a lesson to a class                                             |
| `src/sheet/`                             | The [cheat sheets](lessons.md#cheat-sheets), with their pictures                                    |
| `src/home/`                              | The four tabs of the main menu                                                                      |
| `src/offline/`                           | Keeps the app on the device, see [below](#without-internet)                                         |
| `src/LessonPanel.jsx`, `MovePlayer.jsx`  | What is next to the cube, in a lesson and on the cube screens                                       |
| `src/ui/Screen.styles.js`                | The layout of the screens with a cube                                                               |
| `src/ui/wide.js`                         | When a screen counts as wide, see [below](#phones-tablets-and-computers)                            |
| `src/LessonContents.jsx`                 | The lessons and steps beside the cube, on a computer                                                |
| `src/home/LevelList.jsx`                 | The levels beside their lessons or exercises, on a computer                                         |
| `src/ui/appearance.js`, `appearance.css` | Light and dark colours, and the size of the text                                                    |
| `src/navigation.js`                      | The open tab and screen, kept in the browser history                                                |
| `public/cube-bevelled.glb`               | The shape of one piece, made in Blender (`cube-bevelled.blend`)                                     |

Colours that do not come from MUI are variables in `src/ui/appearance.css`, once for dark and once for light. Use those instead of fixed colours, and look at a new screen in both, and with very large text on a small phone.

Some people see red, orange and green alike. They can turn on a sign for each colour in the settings. So whatever draws stickers needs `Sign` from `src/ui/signs/Sign.jsx`, which only shows it when it is on. The names of the colours in the lessons get theirs from `LessonPanel.styles.js`.

The code of the original project is mostly in `src/three-app.js` and `src/logic/`. Changes there are kept small.

## Rules for the code

`src/architecture.test.js` checks these, and says which file breaks one and how it gets there:

- Lessons, solvers and times know nothing about the screens. In the folders of `src/`, only components (`.jsx`), styles (`.styles.js`), hooks (`use….js`) and two files about the layout may lead to React or MUI. So the rest can be tested without a screen.
- Only a few files draw in 3D. They have a list in that test, and nothing that solves or teaches may lead to them.
- The first page does not load anything in 3D, so that it opens quickly. The screens in `src/screens.js` load it later.
- Only `src/lessons/savedState.js` and the backup use the storage of the browser.
- No files import each other in a circle.

If a rule is in the way, first look for another place for the new code. Only change the rule if it is really wrong.

## Adding a puzzle

A cube is only a number, the stickers along one edge. Every other puzzle has an entry in `src/puzzles/puzzles.js`: its moves, its levels, the names of its texts, its ways to solve it, and what is special about it. The lists of the app, such as the pickers, the timer and the trainer, come from there.

1. Make a folder for it, in `src/puzzles/`, like `src/puzzles/skewb/`: the moves first, then the solvers, the stages and the lessons.
2. Add its entry to `src/puzzles/puzzles.js`, its solvers to `solvers.js` and its shape in 3D to `shapes.js`.
3. Run `npx vitest run src/puzzles`. For each part that the app needs, the test says if the new puzzle has it: texts, a solver for each method, scrambles, a net, sheets, cases to train, sessions for a class and so on. Add them one by one, until nothing is missing.
4. Write its texts in all three languages. `src/localization/words.test.js` compares them.

Do not ask "is it a Skewb?" outside its own folder if a line in the table can say what is different. A few files are still made for each puzzle, as every puzzle needs its own drawing or its own idea there: the figures, the sheets and the hints for the start.

## Phones, tablets and computers

The styles are made for a phone first. `src/ui/wide.js` has the sizes from which on something else comes on top, so that a change for a computer cannot reach a phone:

| Name      | When                                                | What it is for                                                                      |
| --------- | --------------------------------------------------- | ----------------------------------------------------------------------------------- |
| `WIDE`    | A tablet or a computer                              | The tabs are at the side, cards are beside each other, and the words are larger     |
| `DESKTOP` | At least 1200 pixels wide                           | The tabs have more room, and a lesson has its contents beside the cube              |
| `LARGE`   | 1600 pixels or more                                 | The pages use more of the width, and all four cubes of the Learn tab are in one row |
| `BESIDE`  | On its side: the cube, the timer and one's own cube | Two parts beside each other: what to look at, and what to do                        |
| `UPRIGHT` | A tablet that is held upright                       | One part above the other, with a bigger cube than on a phone                        |

A phone that is held sideways is wide but low. It has `LOW` in `src/ui/Screen.styles.js`, and none of these.

On the main tabs, `StyledCards` puts cards beside each other. On a phone it is `display: contents`, as if it was not there. Use a hook such as `useIsDesktop` only for what must not be in the page at all otherwise.

## A quick first visit

Somebody who only wants to have a look does not wait for the whole app:

- The first file has the home screen only. `src/screens.js` lists the other screens, such as the cube with three.js. They come right after the home screen is there, so opening one is usually instant. `src/ui/laterScreen.jsx` shows a sign while one is on its way, and a button to try again without internet.
- The computer solvers run beside the app, in a worker (`src/logic/askWorker.js`). The one of the 3x3 has to make its tables first, and a lesson could not move in that time.
- The app needs four small things for its matrices, which are in `src/logic/matrices.js`. mathjs is only used to test them.
- The words of the language are asked for before the app itself is there, by the script that `scripts/pagesPlugin.js` puts in the page.

## Search engines and shared links

`scripts/pagesPlugin.js` makes a page for each language: `/` speaks the language of the browser, `/fr/` French and `/ar/` Arabic. They are all the same app, and what the user chose always wins. Each page has its own title and description, from `src/localization/pageWords.js`, and its own picture for links that somebody shares, `public/share-en.png` and so on. To add a language, add it there as well, with a picture of 1200x630.

## Without internet

Until the code of the app is there, `index.html` shows a small cube that glows, as the first visit can take some seconds on a slow connection.

After the first visit, the app also opens without internet. `npm run build` writes `dist/sw.js` for that: `scripts/offlinePlugin.js` puts the list of files in front of `src/offline/serviceWorker.js`, a service worker. The browser runs it in the background, and it keeps the files on the device.

- With internet, the page always comes from the site, so a new version shows at the next visit. The page on the device is only for when there is no internet, or no answer within three seconds.
- An installed app can stay open for days, and has no button of the browser to load the page again. So the main pages have one at the top. When the app comes back to the front, `src/offline/newVersion.js` compares the name of its script with the one on the site, and then a message offers the new version.
- A new file in `public/` or `src/` is added to the list by itself. `NOT_NEEDED` in the plugin has the ones to leave out.
- `npm run dev` does not use it. To try it, use `npm run build` and `npm run preview`, open the app, stop the preview and reload.
- Never just delete it: the devices of learners would keep the old one. To switch it off, publish a `sw.js` that deletes its caches and calls `self.registration.unregister()`.

## Saved progress

Everything that a learner has done is only in their browser, in `localStorage`. `src/lessons/savedState.js` is the only file that reads and writes it, apart from the backup in `src/home/backup.js`, and it checks each value, as it can be anything.

A browser may delete that when the device runs out of room. `src/home/protect.js` asks it not to, as soon as there is some progress. Most browsers decide without a word. Firefox shows a question, so there it only comes after a tap on "Save my progress".

## Installing

`public/manifest.webmanifest` lets browsers install the site, with its own icon and window. It is still the same website. `src/home/install.js` knows if the browser can do it: Chrome and Edge can show their question after a tap on our button, and on an iPhone or iPad the card explains how to do it by hand. `scripts/generate-favicons.py` makes the icons.

An installed app on an iPhone or iPad does not share its data with Safari, so the card also says how to take the progress along.

## Deployment

Every push to `main` runs the checks in `.github/workflows/ci-cd.yml`. If they pass, the app is built and published to the [live demo](https://drsiroukane.github.io/rubiks-cube-siroukane/) with GitHub Pages.
