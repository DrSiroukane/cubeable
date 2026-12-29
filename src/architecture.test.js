// Rules about which part of the code may use which other part. They are explained in
// docs/development.md. A test that fails says which file breaks one, and how.
import { existsSync, readFileSync, readdirSync } from "fs";
import { dirname, join, posix } from "path";
import { describe, expect, it } from "vitest";

const ROOT = "src";

const FILES = readdirSync(ROOT, { recursive: true })
  .map((path) => posix.join(ROOT, path.replaceAll("\\", "/")))
  .filter((path) => /\.jsx?$/.test(path) && !/\.test\.|setupTests/.test(path));

const TEXTS = new Map(FILES.map((path) => [path, readFileSync(path, "utf8")]));

// Without what is only loaded later, by import("…").
const IMPORT = /^(?:import|export)\b[^;]*?["']([^"';]+)["'];/gm;

const findFile = (from, name) => {
  const path = join(dirname(from), name).replaceAll("\\", "/");
  return [path, `${path}.js`, `${path}.jsx`].find((each) => TEXTS.has(each));
};

// { files, packages } for each file.
const IMPORTS = new Map(
  FILES.map((path) => {
    const names = [...TEXTS.get(path).matchAll(IMPORT)].map(([, name]) => name);
    const isOwn = (name) => name.startsWith(".");
    return [
      path,
      {
        files: names
          .filter(isOwn)
          .map((name) => findFile(path, name))
          .filter(Boolean),
        packages: names.filter((name) => !isOwn(name)),
      },
    ];
  })
);

// How a file gets to a package, directly or through others: "a.js > b.js > react", or
// null if it does not.
const findWay = (start, isPackage) => {
  const ways = new Map([[start, [start]]]);
  for (const [path, way] of ways) {
    const { files, packages } = IMPORTS.get(path);
    const found = packages.find((name) => isPackage.test(name));
    if (found) return [...way, found].join(" > ");
    for (const next of files) {
      if (!ways.has(next)) ways.set(next, [...way, next]);
    }
  }
  return null;
};

const findWays = (files, isPackage) =>
  files.map((path) => findWay(path, isPackage)).filter(Boolean);

const findCircles = () => {
  const circles = [];
  const finished = new Set();
  const visit = (path, way) => {
    if (way.includes(path)) {
      circles.push([...way.slice(way.indexOf(path)), path].join(" > "));
      return;
    }
    if (finished.has(path)) return;
    IMPORTS.get(path).files.forEach((next) => visit(next, [...way, path]));
    finished.add(path);
  };
  FILES.forEach((path) => visit(path, []));
  return circles;
};

const SCREENS = /^(react|react-dom|@mui|@emotion)(\/|$)/;
const DRAWING_3D = /^three(\/|$)/;

// The layout, for the styles and components. scripts/pagesPlugin.js needs the name of the
// first one.
const LAYOUT = ["src/ui/rightToLeft.js", "src/ui/wide.js"];

// What puts something on the screen: components, styles and hooks.
const isAboutScreens = (path) =>
  /\.jsx$|\.styles\.js$|\/use[A-Z][A-Za-z]*\.js$/.test(path) ||
  LAYOUT.includes(path);

// The files right in src/ hold the screens together.
const isInFolder = (path) => path.split("/").length > 2;

// Shapes, and what is drawn on them.
const FILES_WITH_3D = [
  "src/cube/stickerLetters.js",
  "src/cube/frontLabel.js",
  "src/cube/look.js",
  "src/cube/lookControls.js",
  "src/puzzles/shapes.js",
  "src/puzzles/pyramid/pyramidShape.js",
  "src/ui/signs/stickerSigns.js",
  "src/puzzles/skewb/roundPiece.js",
  "src/puzzles/skewb/skewbShape.js",
  "src/puzzles/square1/square1Shape.js",
  "src/puzzles/megaminx/minxShape.js",
  "src/cube/swipe.js",
  "src/three-app.js",
  "src/cube/turnArrows.js",
  "src/cube/turnClock.js",
];

// Each folder only uses those before it, or in the same row. The files right in src/ hold
// everything together. Only these two are used from there, which are of the original
// project.
const USED_FROM_ROOT = ["src/context.jsx", "src/Version.jsx"];

const LAYERS = [
  ["logic", "offline", "storage"],
  ["puzzles", "solvers"],
  ["lessons"],
  ["localization"],
  ["ui"],
  ["cube"],
  ["features"],
];

const getFolder = (path) => (isInFolder(path) ? path.split("/")[1] : null);

const getLayer = (path) => {
  // The pictures of the puzzles are parts of screens, although they are with them.
  const folder =
    getFolder(path) === "puzzles" && isAboutScreens(path)
      ? "ui"
      : getFolder(path);
  return LAYERS.findIndex((folders) => folders.includes(folder));
};

const getFeature = (path) =>
  getFolder(path) === "features" ? path.split("/")[2] : null;

// Which other features a feature may use. The main menu shows something of most of them,
// and none of them needs the menu. A new one here is fine if it makes no circle.
const USED_FEATURES = {
  backup: ["own", "timer", "trainer"],
  blind: [],
  coach: ["lessons"],
  feedback: [],
  home: ["backup", "coach", "feedback", "own", "sheet", "timer", "trainer"],
  lessons: ["blind", "trainer"],
  own: [],
  sheet: ["blind", "coach", "trainer"],
  solve: ["own", "timer"],
  timer: ["own", "trainer"],
  trainer: ["blind"],
};

// { from, to } for each import of a file in a folder.
const LINKS = FILES.filter(isInFolder).flatMap((from) =>
  IMPORTS.get(from).files.map((to) => ({ from, to }))
);

const name = ({ from, to }) => `${from} > ${to}`;

// What docs/development.md says about everything that is saved: { key, file, isInBackup }.
const SAVED = [
  ...readFileSync("docs/development.md", "utf8").matchAll(
    /^\| `(rubiks-cube-[a-z-]+)` +\| `([^`]+)` +\|.*\| (Yes|No)\b[^|]*\|\r?$/gm
  ),
].map(([, key, file, answer]) => ({ key, file, isInBackup: answer === "Yes" }));

describe("the parts of the code", () => {
  it("finds the files and what they import", () => {
    expect(FILES.length).toBeGreaterThan(400);
    expect(findWay("src/index.jsx", SCREENS)).toBe("src/index.jsx > react");
    expect(findWay("src/CubeScreen.jsx", DRAWING_3D)).toMatch(/ > three/);
    const named = [...FILES_WITH_3D, ...LAYOUT];
    expect(named.filter((path) => !existsSync(path))).toEqual([]);
  });

  it("keeps lessons, solvers and times apart from the screens", () => {
    const files = FILES.filter(
      (path) => isInFolder(path) && !isAboutScreens(path)
    );
    expect(findWays(files, SCREENS)).toEqual([]);
  });

  it("only draws in 3D in a few files", () => {
    const files = FILES.filter((path) =>
      IMPORTS.get(path).packages.some((name) => DRAWING_3D.test(name))
    );
    expect(files.filter((path) => !FILES_WITH_3D.includes(path))).toEqual([]);
  });

  it("solves and teaches without anything in 3D", () => {
    const files = FILES.filter(
      (path) =>
        isInFolder(path) &&
        !isAboutScreens(path) &&
        !FILES_WITH_3D.includes(path)
    );
    expect(findWays(files, DRAWING_3D)).toEqual([]);
  });

  it("shows the first page without loading anything in 3D", () => {
    expect(findWay("src/index.jsx", DRAWING_3D)).toBeNull();
  });

  it("only saves in the browser in one place, apart from the backup", () => {
    const files = FILES.filter((path) =>
      /\b(localStorage|sessionStorage|indexedDB)\b/.test(TEXTS.get(path))
    );
    expect(files.sort()).toEqual([
      "src/features/backup/backup.js",
      "src/storage/savedState.js",
    ]);
  });

  it("lists everything that is saved, and what the backup has", () => {
    const saved = FILES.flatMap((file) =>
      [...TEXTS.get(file).matchAll(/createSavedState\(\s*"([^"]+)"/g)].map(
        ([, key]) => ({ key, file })
      )
    );
    // Each state is found, whatever the call looks like.
    const isSaving = /\bcreateSavedState\(/;
    expect(saved).toHaveLength(
      FILES.filter((path) => isSaving.test(TEXTS.get(path))).length
    );

    const backup = "src/features/backup/backup.js";
    const isInBackup = ({ key, file }) =>
      TEXTS.get(backup).includes(`"${key}"`) ||
      IMPORTS.get(backup).files.includes(file);
    const sort = (list) =>
      list.toSorted((one, other) => one.key.localeCompare(other.key));
    expect(sort(SAVED)).toEqual(
      sort(saved.map((one) => ({ ...one, isInBackup: isInBackup(one) })))
    );
  });

  it("builds each part on those below it", () => {
    const unknown = FILES.filter(isInFolder).filter(
      (path) => getLayer(path) < 0
    );
    expect(unknown).toEqual([]);
    const isWrong = ({ from, to }) =>
      isInFolder(to)
        ? getLayer(to) > getLayer(from)
        : !USED_FROM_ROOT.includes(to);
    expect(LINKS.filter(isWrong).map(name)).toEqual([]);
  });

  it("keeps the features apart", () => {
    const links = LINKS.map((link) => ({
      ...link,
      feature: getFeature(link.from),
      used: getFeature(link.to),
    })).filter(({ feature, used }) => feature && used && feature !== used);
    expect(
      links
        .filter(({ feature, used }) => !USED_FEATURES[feature]?.includes(used))
        .map(name)
    ).toEqual([]);

    // What is allowed is also needed, and leads to no circle.
    const visit = (feature, way) => {
      expect(way).not.toContain(feature);
      for (const used of USED_FEATURES[feature]) {
        expect(
          links.some((link) => link.feature === feature && link.used === used)
        ).toBe(true);
        visit(used, [...way, feature]);
      }
    };
    Object.keys(USED_FEATURES).forEach((feature) => visit(feature, []));
  });

  it("has no files that import each other in a circle", () => {
    expect(findCircles()).toEqual([]);
  });
});
