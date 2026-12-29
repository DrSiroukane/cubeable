// The French words of the third extra level, full F2L. They belong to fr.js.
import {
  FULL_PAIRS,
  PAIR_PACKS,
  findLastInsert,
  readPairName,
} from "../../solvers/fullPairs.js";

const EDGE = {
  front: "devant",
  right: "à droite",
  back: "derrière",
  left: "à gauche",
};

const WHITE = {
  front: "le blanc est face à toi",
  right: "le blanc regarde à droite",
  up: "le blanc est en haut",
};

const SHORT_WHITE = {
  front: "blanc devant",
  right: "blanc à droite",
  up: "blanc en haut",
};

const SIDE = { front: "de devant", right: "de droite" };

const capitalise = (text) => text[0].toUpperCase() + text.slice(1);

// A short name for the lists, and a sentence that says how the case looks.
const DESCRIBE = {
  onTop: ({ white, edge, isSame }) => ({
    title: `${SHORT_WHITE[white]}, arête ${EDGE[edge]}, ${isSame ? "même couleur" : "différentes"}`,
    hold: `Le coin est au-dessus de sa place, et ${WHITE[white]}. L'arête est ${EDGE[edge]}, et les deux montrent ${isSame ? "la même couleur" : "des couleurs différentes"} en haut.`,
  }),
  whiteUp: ({ edge, colour }) => ({
    title: `Blanc en haut, arête ${EDGE[edge]}, couleur ${colour === "front" ? "de devant" : "du côté droit"}`,
    hold: `Le coin est au-dessus de sa place, et le blanc est en haut. L'arête est ${EDGE[edge]}, et en haut elle a la couleur de la face ${SIDE[colour]}.`,
  }),
  cornerIn: ({ white, edge }) => ({
    title: `Coin dedans${white === "below" ? "" : ` avec le ${SHORT_WHITE[white]}`}, arête ${EDGE[edge]}`,
    hold: `Le coin est déjà à sa place, ${white === "below" ? "et il est bon" : `mais ${WHITE[white]}`}. Tourne le haut jusqu'à ce que l'arête aille avec la face ${SIDE[edge]}.`,
  }),
  edgeIn: ({ white, isFlipped }) => ({
    title: `Arête dedans${isFlipped ? " mais retournée" : ""}, ${SHORT_WHITE[white]}`,
    hold: `L'arête est déjà à sa place${isFlipped ? ", mais elle est retournée" : ""}. Le coin est au-dessus, et ${WHITE[white]}.`,
  }),
  bothIn: ({ white, isFlipped }) =>
    white === "below"
      ? {
          title: "Les deux dedans, seule l'arête est retournée",
          hold: "Les deux pièces sont à leur place. Le coin est bon, mais l'arête est retournée.",
        }
      : {
          title: `Les deux dedans, ${SHORT_WHITE[white]}${isFlipped ? ", arête retournée" : ""}`,
          hold: `Les deux pièces sont à leur place, mais ${WHITE[white]}. L'arête est ${isFlipped ? "retournée" : "bonne"}.`,
        },
};

const describe = (name) => {
  const about = readPairName(name);
  const { title, hold } = DESCRIBE[about.kind](about);
  return { title: capitalise(title), hold };
};

export const pairCases = {
  joinedFront: { title: "Paire formée devant" },
  joinedRight: { title: "Paire formée à droite" },
  apartBack: describe("rightBackOther"),
  apartLeft: describe("frontLeftOther"),
  ...Object.fromEntries(
    Object.keys(FULL_PAIRS).map((name) => [name, describe(name)])
  ),
};

export const makePairExplanations = (nameColours) => ({
  fullPair: ({ name, piece, isTurned }) =>
    `Tiens la place finale de la paire ${nameColours(piece)} devant à droite. ${pairCases[name].hold} Fais \`${FULL_PAIRS[name]}\`.${
      isTurned
        ? " Seul le début est différent ici, car le haut doit d'abord y amener les pièces."
        : ""
    }`,
});

const FIRST_NOTES = {
  cornerIn: {
    R: "Le côté droit sort le coin.",
    F: "L'avant sort le coin.",
  },
  edgeIn: {
    R: "Le côté droit sort l'arête.",
    F: "L'avant sort l'arête.",
  },
  others: {
    R: "Le côté droit s'ouvre et se ferme, et les pièces bougent.",
    F: "L'avant s'ouvre et se ferme, et les pièces bougent.",
  },
};

const LAST_NOTES = {
  joined: "Maintenant la paire est formée, et elle entre.",
  apart:
    "Maintenant c'est un cas du niveau 2 : elles se réunissent et entrent.",
};

const makeNotes = (name, parts) => {
  const notes = FIRST_NOTES[readPairName(name).kind] ?? FIRST_NOTES.others;
  return [
    notes[parts[0].match(/[RF]/)[0]],
    LAST_NOTES[findLastInsert(parts[1])],
  ];
};

const MIRRORED =
  "L'image du dernier dans un miroir : le côté droit et l'avant échangent leurs mouvements, et le haut tourne dans l'autre sens.";

const WHY = {
  rightLeftOther:
    "C'est `R U R'` deux fois : avec `U'` avant la première, et `U` avant la deuxième.",
  rightRightOther:
    "Presque comme avec l'arête à gauche. Seule la première partie est maintenant `R U' R'`.",
  rightFrontOther:
    "L'avant aide d'abord, avec `F' U2 F`. Puis le côté droit insère les deux.",
  frontBackSame:
    "`R U R'` forme la paire. `U2` l'amène devant, et `R U' R'` l'insère.",
  frontLeftSame:
    "La même idée. Seulement, c'est `R U2 R'` qui forme la paire cette fois.",
  frontFrontSame:
    "Ici, l'arête est du même côté que le blanc. L'avant sépare les deux, puis le côté droit les insère.",
  upRightFront:
    "Tu connais ce cas du niveau 2. `R U2 R'` met le blanc sur le côté.",
  upLeftFront:
    "Presque pareil : maintenant c'est `R U' R'` qui met le blanc sur le côté.",
  upBackFront: "Après `R U2 R'`, la paire est formée.",
  upRightRight:
    "Ça commence comme la croix jaune : `F` ouvre et `F'` ferme. Entre les deux, il y a `U R U' R'`. Après ça, la paire est formée devant.",
  upFrontFront:
    "L'image du dernier dans un miroir est lente pour la plupart des doigts. Voici donc un algorithme qui n'utilise que `R` et `U`.",
  belowCornerFront:
    "Tu connais ce cas de l'étage du milieu, au niveau 1. Après les quatre premiers mouvements, la paire est formée.",
  frontCornerRight:
    "C'est `R U' R'` deux fois, avec `U` entre les deux. La première fois sort le coin, et la deuxième insère la paire formée.",
  rightCornerRight:
    "C'est `R U R'` deux fois, avec `U'` entre les deux. Tu l'as fait au niveau 2, quand un coin était coincé.",
  rightEdgeSolved:
    "C'est `R U R'` deux fois. La première fois sort l'arête, et la deuxième insère les deux.",
  frontEdgeSolved:
    "Les mêmes mouvements que dans le dernier. Seul le haut tourne toujours dans l'autre sens, et `U2` reste `U2`.",
  rightEdgeFlipped:
    "L'avant sort l'arête, et le côté droit insère les deux. Ainsi, l'arête revient dans le bon sens.",
  upEdgeFlipped:
    "Seulement six mouvements : le côté droit sort l'arête, et l'avant insère les deux.",
  upEdgeSolved:
    "Au niveau 2, il fallait onze mouvements. Ici, il n'en faut que sept : `R2` quatre fois, et le haut tourne entre chaque.",
  rightBothSolved:
    "Le Sune est dedans. Après `R U2` vient `R U R' U R U2 R'`, et son dernier `R'` avec encore un `R'` donne le `R2`.",
  frontBothSolved:
    "C'est le dernier à l'envers. Donc maintenant l'Antisune est dedans, et le premier `R2` est un `R` et son début.",
  rightBothFlipped:
    "L'algorithme de la croix jaune est dedans : `F R U R' U' F'`. Il n'y a que `R U` avant, et `R'` après.",
  frontBothFlipped: "C'est le dernier à l'envers.",
  belowBothFlipped:
    "Au niveau 2, il fallait onze mouvements, et ici neuf. Apprends-les en trois parties.",
};

const NOTES = {
  upRightRight: [
    "`F` ouvre, `F'` ferme.",
    "La paire est formée, et elle entre.",
  ],
  upFrontFront: [
    "Le côté droit s'ouvre.",
    "Le milieu.",
    "Le côté droit se ferme.",
  ],
  upEdgeFlipped: ["Le côté droit sort l'arête.", "L'avant insère les deux."],
  upEdgeSolved: [
    "Le demi-tour emmène les deux pièces derrière.",
    "Encore la même chose.",
    "`R2`, et cette fois `U2` avant le dernier.",
  ],
  rightBothSolved: [
    "Les deux pièces sortent.",
    "Le Sune, sans sa fin.",
    "La fin, et `R'`.",
  ],
  frontBothSolved: [
    "`R`, et le début de l'Antisune.",
    "La suite.",
    "Et la fin.",
  ],
  rightBothFlipped: [
    "Les deux pièces montent.",
    "L'algorithme de la croix jaune.",
    "La paire est formée, et elle entre.",
  ],
  frontBothFlipped: [
    "Les deux pièces montent.",
    "L'algorithme de la croix jaune, à l'envers.",
    "La paire est formée, et elle entre.",
  ],
  belowBothFlipped: [
    "Le coin monte.",
    "L'arête monte aussi, et le coin descend.",
    "La paire se forme derrière, et elle entre.",
  ],
};

const teach = ([name, parts]) => [
  name,
  {
    title: pairCases[name].title,
    text: [
      pairCases[name].hold,
      `\`${FULL_PAIRS[name]}\``,
      WHY[name] ?? MIRRORED,
    ],
    notes: NOTES[name] ?? makeNotes(name, parts),
  },
];

const makePack = (id, { title, known, practice }) => ({
  title,
  steps: {
    ...Object.fromEntries(Object.entries(PAIR_PACKS[id]).map(teach)),
    practice: { title: "Entraînement", text: practice },
    mixed: {
      title: "Entraînement : paires au hasard",
      text: [
        `N'importe lequel des 41 cas peut venir, et tu en connais maintenant ${known}.${
          known < 41
            ? " Pour les autres, ramène la paire à un cas que tu connais, comme au niveau 2."
            : " C'est tout !"
        }`,
      ],
    },
  },
});

export const pairLessons = {
  fullPairs: {
    title: "Toutes les paires",
    steps: {
      goal: {
        title: "Voir, et faire",
        text: [
          "Au niveau 2, tu as appris à comprendre les paires : tu ramènes chacune à un cas que tu connais. C'est la meilleure façon de commencer. Mais il n'y a que 41 cas pour une paire, alors beaucoup de cubeurs apprennent un algorithme pour chacun. Ils appellent ça Full F2L.",
          "Ça n'économise presque pas de mouvements. Ce que tu gagnes, c'est du temps : tu vois le cas, et tes mains savent tout de suite quoi faire.",
          "Ce niveau est un bonus. Apprends d'abord le niveau 3, il fait gagner plus. Et n'aie pas peur du nombre : 38 des 41 cas vont par paires, l'un étant l'image de l'autre dans un miroir, et tu apprends les deux ensemble.",
        ],
      },
      look: {
        title: "Trois choses à regarder",
        text: [
          "Tiens la place de la paire devant à droite. Si le coin est en haut, tourne le haut jusqu'à ce qu'il soit au-dessus de cette place.",
          "Pose-toi alors trois questions. Où est le blanc ? Où est l'arête ? Et les deux montrent-ils la même couleur en haut, ou des couleurs différentes ?",
          "Ici, le blanc regarde à droite, l'arête est à gauche, et les couleurs sont différentes. Chaque cas a un nom comme ça.",
        ],
      },
      fingers: {
        title: "Deux façons de le tenir",
        text: [
          "Beaucoup de ces algorithmes commencent par `F'`. C'est lent pour tes doigts ? Alors tourne d'abord le cube entier, avec `y'`. Maintenant, `R'` fait ce que faisait `F'`, et `R` fait ce que faisait `F`.",
          "Ainsi, `F' U F` devient `y' R' U R`, et la paire entre derrière à droite. Prends la façon que tu préfères.",
        ],
        notes: [
          "Le cube entier tourne. La place est maintenant derrière à droite.",
          "Les mêmes mouvements, mais avec le côté droit.",
        ],
      },
    },
  },

  pairsApart: makePack("pairsApart", {
    title: "Paires 1 : couleurs différentes en haut",
    known: 10,
    practice: [
      "Le coin et l'arête montrent des couleurs différentes en haut. Les trois derniers mouvements sont alors toujours `R U R'` ou `F' U' F`.",
      "Amène d'abord le coin au-dessus de sa place. Puis regarde où est le blanc, et où est l'arête.",
    ],
  }),

  pairsAlike: makePack("pairsAlike", {
    title: "Paires 2 : la même couleur en haut",
    known: 16,
    practice: [
      "Le coin et l'arête montrent la même couleur en haut. L'arête est du côté où est le blanc ? Alors les premiers mouvements les séparent.",
      "Dans les quatre autres cas, les premiers mouvements forment la paire.",
    ],
  }),

  pairsWhiteUp: makePack("pairsWhiteUp", {
    title: "Paires 3 : blanc en haut",
    known: 20,
    practice: [
      "Le blanc est en haut. Les trois premiers mouvements le mettent sur le côté, et c'est alors un cas du niveau 2.",
      "Compare le haut de l'arête avec les centres de devant et de droite.",
    ],
  }),

  pairsWhiteUpMore: makePack("pairsWhiteUpMore", {
    title: "Paires 4 : blanc en haut, les autres",
    known: 24,
    practice: [
      "L'arête est derrière ou à gauche : les premiers mouvements forment la paire.",
      "Elle est devant ou à droite, juste à côté du coin : ce sont les deux cas difficiles.",
    ],
  }),

  pairsCornerIn: makePack("pairsCornerIn", {
    title: "Paires 5 : le coin est dedans",
    known: 30,
    practice: [
      "Le coin est à sa place, et seule l'arête est en haut. Tourne d'abord le haut jusqu'à ce que l'arête aille avec une face.",
      "Les six ont deux parties : sortir le coin, et insérer les deux.",
    ],
  }),

  pairsEdgeIn: makePack("pairsEdgeIn", {
    title: "Paires 6 : l'arête est dedans",
    known: 36,
    practice: [
      "L'arête est à sa place. Amène le coin au-dessus d'elle, et regarde où est le blanc.",
      "Si l'arête est retournée, deux faces travaillent : l'une la sort, et l'autre insère les deux. Si elle est bonne, seul le côté droit tourne.",
    ],
  }),

  pairsBothIn: makePack("pairsBothIn", {
    title: "Paires 7 : les deux sont dedans",
    known: 41,
    practice: [
      "Les deux pièces sont à leur place, mais pas dans le bon sens. Regarde d'abord le blanc, puis l'arête.",
      "Ce sont les plus longs. Ils ne viennent pas souvent, alors apprends-les en dernier.",
    ],
  }),

  fullPairsSolve: {
    title: "Toutes les paires dans une résolution",
    steps: {
      four: {
        title: "Entraînement : quatre paires",
        text: [
          "La croix est faite. Insère les quatre paires, et commence par celle que tu vois en premier.",
          "L'aide de l'application prend le chemin le plus court. Ça peut aussi être un cas du niveau 2, à une autre place.",
        ],
      },
      full: {
        title: "Entraînement : une résolution complète",
        text: [
          "D'abord la croix, puis les paires. Le haut se fait comme au niveau 2, et les dernières pièces comme au niveau 3.",
          "Ne t'arrête pas pour un cas que tu as oublié. Fais-le comme au niveau 2, et entraîne-toi plus tard dans l'onglet « Pratiquer ».",
        ],
      },
    },
  },
};
