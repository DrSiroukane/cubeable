// The fourth extra level: the 3x3 with one hand (OH). The cube is in the left hand, where
// R and U are the easy turns. L is under the palm, M needs a second hand, and B is hard to
// reach. So everything here goes without them.
//
// Each algorithm is split into its parts. A name is that of the same case in Level 2, 3
// or 4. There, the cube may be held in another way.
import { SINGLE_LAST_EDGES } from "./algorithms.js";

// The same four cases as LAST_EDGES, without the middle layer.
export const HAND_EDGES = SINGLE_LAST_EDGES;

export const HAND_EDGE_PARTS = {
  frontToRight: ["R U' R U", "R U R U'", "R' U' R2"],
  frontToLeft: ["R2 U R U", "R' U' R' U'", "R' U R'"],
  opposite: ["R2 U2 R U2 R2", "U2", "R2 U2 R U2 R2"],
  neighbours: ["R' U' R U'", "R U R U'", "R' U R U", "R2 U' R'", "U2"],
};

export const HAND_TOP_PACKS = {
  // The algorithms of Level 4. Only M is written with two turns here: M is r' R, and M'
  // is r R'.
  handMiddle: {
    edgesNear: ["r U R' U'", "r' R", "U R U' R'"],
    edgesOpposite: ["R U R' U'", "r R'", "U R U' r'"],
    noEdges: ["r U R' U'", "r2 R2", "U R U' R'", "U' r R'"],
    dotMiddle: ["r' R U", "R U R' U'", "r R2 F R F'"],
  },
  // These have L in Level 4.
  handLeft: {
    pLeft: ["R'", "U' F' U F", "R"],
    smallRight: ["R' U'", "R' F R F'", "R' F R F'", "U R"],
    lightningLeft: ["F R'", "F' U' F U", "R U' F'"],
    pBackLeft: ["F U R'", "U' F' U F", "R F'"],
    wLeft: ["R U R'", "U2 F' U' F", "U' R U' R'"],
  },
};

// Level 3: those with L or B there.
export const HAND_LAST_PARTS = {
  aBack: ["x", "R' U R' D2", "R U' R' D2", "R2 x'"],
  aRight: ["x", "R2 D2", "R U R' D2", "R U' R x'"],
  jLeft: ["x", "R2 F R F'", "R U2 r' U", "r U2 x'"],
  rLeft: ["R U R' F'", "R U2 R' U2", "R' F R U", "R U2 R'"],
  nLeft: ["R' U R U'", "R' F' U' F", "R U R' F", "R' F' R", "U' R"],
};

const joinParts = (cases) =>
  Object.fromEntries(
    Object.entries(cases).map(([name, parts]) => [name, parts.join(" ")])
  );

export const HAND_TOP = joinParts(
  Object.assign({}, ...Object.values(HAND_TOP_PACKS))
);

export const HAND_LAST = joinParts(HAND_LAST_PARTS);
