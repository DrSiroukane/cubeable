// The French words of the lessons about a Megaminx, which belong to fr.js.
import {
  makeFaceSteps,
  nameFaceCases,
} from "../../puzzles/megaminx/minxCases.js";
import { quiz as quizOfCube } from "./frQuestions.js";

const COLOURS = {
  U: "gris",
  D: "blanc",
  F: "vert clair",
  R: "rose",
  L: "orange",
  C: "crème",
  G: "bleu clair",
  H: "bleu foncé",
  J: "jaune",
  K: "rouge",
  N: "violet",
  B: "vert foncé",
};

const nameColours = (piece) => {
  const names = [...piece].map((letter) => COLOURS[letter]);
  return names.length === 1
    ? names[0]
    : `${names.slice(0, -1).join(", ")} et ${names.at(-1)}`;
};

const KINDS = {
  1: "C'est un centre : il a 1 autocollant.",
  2: "C'est une arête : elle a 2 autocollants.",
  3: "C'est un coin : il a 3 autocollants.",
};

const sayKind = ({ count }) => KINDS[count];

const NAMES = {
  U: "U",
  F: "F",
  R: "R",
  L: "L",
  H: "DR",
  J: "DL",
};

const MEANINGS = {
  U: "« up », le haut",
  F: "« front », la face avant",
  R: "« right », la droite",
  L: "« left », la gauche",
  H: "« down right », la face en bas à droite",
  J: "« down left », la face en bas à gauche",
};

export const minxQuestions = {
  minxCorner: {
    ask: "Touche un coin.",
    right: "Oui ! Un coin a 3 autocollants, et il y a 20 coins.",
    wrong: sayKind,
  },
  minxEdge: {
    ask: "Touche une arête.",
    right: "Oui ! Une arête a 2 autocollants, et il y a 30 arêtes.",
    wrong: sayKind,
  },
  minxCentre: {
    ask: "Touche un centre.",
    right:
      "Oui ! Un centre a 1 autocollant, et il ne quitte jamais sa place. Il montre la couleur de sa face.",
    wrong: sayKind,
  },
  minxLetter: {
    ask: ({ letter }) => `Touche la face que \`${NAMES[letter]}\` tourne.`,
    right: ({ letter }) =>
      `Oui ! \`${NAMES[letter]}\` veut dire ${MEANINGS[letter]}.`,
    wrong: ({ letter }) =>
      `Pas celle-là. \`${NAMES[letter]}\` veut dire ${MEANINGS[letter]}.`,
  },
};

export const minxExplanations = {
  minxWhiteBelow: () =>
    "Tiens d'abord le centre blanc en bas, avec le gris en haut. Ça reste comme ça jusqu'à la fin.",
  minxStarTurn: ({ pieces: [piece] }) =>
    `L'arête ${nameColours(piece)} : amène-la sur la face de son autre couleur, avec cette couleur dessus. Tourne ensuite cette face jusqu'à ce que le blanc rejoigne le blanc.`,
  minxCornerRight: ({ pieces: [piece] }) =>
    `Le coin ${nameColours(piece)} est au-dessus de son emplacement, et le blanc est sur la face en bas à droite : \`DR F DR'\`. S'il y a des mouvements avant, ils l'amènent là.`,
  minxCornerLeft: ({ pieces: [piece] }) =>
    `Le coin ${nameColours(piece)} est au-dessus de son emplacement, et le blanc est sur la face en bas à gauche : \`DL' F' DL\`. S'il y a des mouvements avant, ils l'amènent là.`,
  minxCornerFront: ({ pieces: [piece] }) =>
    `Le coin ${nameColours(piece)} est au-dessus de son emplacement, et le blanc te regarde : \`DR F2 DR'\` le pivote, puis \`F'\`, et \`DR F DR'\` l'insère.`,
  minxCornerOut: () =>
    "Ce coin est dans un mauvais emplacement. Les mêmes trois mouvements le font sortir.",
  minxEdgeRight: ({ pieces: [piece] }) =>
    `L'arête ${nameColours(piece)} va avec la face en bas à droite. Éloigne-la avec \`F'\`. Ensuite \`DL' F DL\`, \`F\`, \`DR F' DR'\` l'insère.`,
  minxEdgeLeft: ({ pieces: [piece] }) =>
    `L'arête ${nameColours(piece)} va avec la face en bas à gauche. Éloigne-la avec \`F\`. Ensuite \`DR F' DR'\`, \`F'\`, \`DL' F DL\` l'insère.`,
  minxEdgeOut: () =>
    "Cette arête est dans un mauvais emplacement. Les mêmes mouvements la font sortir.",
  minxSideFirst: ({ pieces: [piece] }) =>
    `L'arête ${nameColours(piece)} vient sur la face avant, avec son autocollant ${COLOURS[[...piece].find((letter) => "FRCGL".includes(letter))]} devant. Tourne ensuite la face avant jusqu'à ce qu'elle soit en bas à gauche.`,
  minxSideCornerRight: ({ pieces: [piece] }) =>
    `Le coin ${nameColours(piece)} : \`F'\` monte son emplacement à droite. Le coin est au-dessus, donc \`R U R'\` l'insère, et \`F\` remet tout en place.`,
  minxSideCornerFront: ({ pieces: [piece] }) =>
    `Le coin ${nameColours(piece)} : monte son emplacement en haut à droite avec \`F2'\`. \`U'\` y amène le coin, et \`F2\` le descend.`,
  minxSideCornerOut: () =>
    "Ce coin est dans un mauvais emplacement. Les mêmes mouvements le font sortir.",
  minxSideEdgeFront: ({ pieces: [piece] }) =>
    `L'arête ${nameColours(piece)} : \`F'\` monte son emplacement à droite. Puis viennent les mouvements de l'étage du milieu d'un cube, \`U R U' R' U' F' U F\`, et \`F\` remet tout en place.`,
  minxSideEdgeTop: ({ pieces: [piece] }) =>
    `L'arête ${nameColours(piece)} : \`F'\` monte son emplacement à droite. Puis viennent les mouvements de l'étage du milieu d'un cube, \`U' F' U F U R U' R'\`, et \`F\` remet tout en place.`,
  minxSideEdgeOut: () =>
    "Cette arête est dans un mauvais emplacement. Les mêmes mouvements la font sortir.",
  minxUpperRight: ({ pieces: [piece] }) =>
    `Le coin ${nameColours(piece)} est au-dessus de son emplacement, et la couleur de la face d'en bas est à droite : \`R U R'\`.`,
  minxUpperFront: ({ pieces: [piece] }) =>
    `Le coin ${nameColours(piece)} est au-dessus de son emplacement, et la couleur de la face d'en bas est devant : \`F' U' F\`.`,
  minxUpperTop: ({ pieces: [piece] }) =>
    `Le coin ${nameColours(piece)} est au-dessus de son emplacement, et la couleur de la face d'en bas est en haut : \`R U2 R'\` le pivote, puis \`U'\`, et \`R U R'\` l'insère.`,
  minxUpperOut: () =>
    "Ce coin est dans un mauvais emplacement. Les mêmes trois mouvements le font sortir.",
  minxRingFront: ({ pieces: [piece] }) =>
    `L'arête ${nameColours(piece)} va avec la face avant et sa place est à droite : \`U R U' R'\`, puis \`U' F' U F\`.`,
  minxRingTop: ({ pieces: [piece] }) =>
    `L'arête ${nameColours(piece)} va avec la face de droite et sa place est devant : \`U' F' U F\`, puis \`U R U' R'\`.`,
  minxRingOut: () =>
    "Cette arête est dans un mauvais emplacement. Les mêmes mouvements la font sortir.",
  minxStarApart: () =>
    "Deux arêtes ne sont pas grises en haut, et il y en a une bonne entre elles. Tiens l'une des deux devant et l'autre derrière à droite : `F`, `R U R' U'`, `F'`.",
  minxStarBeside: () =>
    "Deux arêtes côte à côte ne sont pas grises en haut. Tiens-les devant et à droite : `F`, `U R U' R'`, `F'`.",
  minxStarFour: () =>
    "Une seule arête est grise en haut. Un algorithme en fait trois, puis un autre finit l'étoile.",
  minxTurnTop: () =>
    "Tourne le haut jusqu'à ce que ses pièces soient au-dessus des couleurs qui vont avec elles.",
  minxTopEdgesOnce: () =>
    "Deux arêtes côte à côte sont bien placées. Tiens-les devant et à gauche : `R U R' U R U2' R'`. Tourne ensuite le haut jusqu'à ce que les cinq soient bien placées.",
  minxTopEdgesAgain: () =>
    "Un seul algorithme ne suffit pas ici. Fais `R U R' U R U2' R'`, et on regarde de nouveau.",
  minxTopCornersOnce: () =>
    "Trois coins doivent échanger leurs places. Tiens les deux autres derrière et à droite : `U' R' U L`, puis `U' R U L'`.",
  minxTopCornersAgain: () =>
    "Un seul algorithme ne suffit pas ici. Fais `U' R' U L U' R U L'`, et on regarde de nouveau.",
  minxTwistAll: () =>
    "Tous les coins sont à leur place, mais certains sont mal orientés. Tiens l'un d'eux devant à droite, et fais `R' DR' R DR` jusqu'à ce que le gris soit en haut. Tourne ensuite seulement le haut pour y amener le suivant. Entre-temps, les faces ont l'air mélangées. Le dernier mouvement remet tout en ordre.",

  minxPair: ({ pieces: [corner, edge] }) =>
    `Le coin ${nameColours(corner)} et l'arête ${nameColours(edge)} entrent ensemble. D'abord ils viennent côte à côte, puis l'emplacement s'ouvre, et ils entrent.`,
  minxPairOut: () =>
    "Ces pièces sont dans un mauvais emplacement. Trois mouvements les font sortir.",
  minxSidePair: ({ pieces: [corner, edge] }) =>
    `Le coin ${nameColours(corner)} et l'arête ${nameColours(edge)} entrent ensemble, pendant que la face avant est tournée.`,
  minxSidePairOut: () =>
    "Ces pièces sont dans un mauvais emplacement. L'emplacement monte, trois mouvements les font sortir, et il redescend.",
  minxUpperPair: ({ pieces: [corner, edge] }) =>
    `Le coin ${nameColours(corner)} et l'arête ${nameColours(edge)} entrent ensemble, comme sur un cube.`,
  minxUpperPairOut: () =>
    "Ces pièces sont dans un mauvais emplacement. Trois mouvements les font sortir.",
  minxFaceUp: ({ pieces }) =>
    `L'étoile grise est là, et ${pieces.length} coins ne sont pas encore gris en haut. Un seul algorithme les oriente tous.`,
  minxLastCornersOnce: () =>
    "Tout le haut est gris. Maintenant les coins échangent leurs places, avec un seul algorithme, et le haut tourne jusqu'à ce qu'ils soient bien placés.",
  minxLastCornersAgain: () =>
    "Tout le haut est gris. Ici, les coins ont besoin de deux algorithmes. Voici le premier.",
  minxLastEdgesOnce: () =>
    "Il ne reste que des arêtes. Cet algorithme finit tout.",
  minxLastEdgesAgain: () =>
    "Il ne reste que des arêtes. Ici, il leur faut plus d'un algorithme. Voici le premier.",
};

const quiz = {
  ...quizOfCube,
  text: [
    "Réponds en touchant le Megaminx. Fais-le glisser pour regarder les autres faces. Prends ton temps : une mauvaise réponse n'est pas grave.",
  ],
};

const CORNER_NAMES = {
  URF: "devant à droite",
  ULF: "devant à gauche",
  ULG: "à gauche",
  UCG: "derrière",
  URC: "à droite",
};

const SIDE_NAMES = {
  F: "vers l'avant",
  R: "vers la droite",
  C: "vers l'arrière à droite",
  G: "vers l'arrière à gauche",
  L: "vers la gauche",
};

const NUMBERS = { 2: "Deux", 3: "Trois", 4: "Quatre", 5: "Cinq" };

const nameFace = (count, number) =>
  `${NUMBERS[count]} à orienter, nº ${number}`;

export const minxCases = {
  ...nameFaceCases(nameFace),
  "minxLastCorners/short": "Deux paires",
  "minxLastCorners/long": "Aucune paire",
  "minxLastEdges/one": "Devant et à gauche en place",
  "minxLastEdges/two": "Les deux de derrière en place",
  "minxLastEdges/three":
    "Aucune en place, celle de devant va derrière à gauche",
  "minxLastEdges/four": "Aucune en place, celle de devant va derrière à droite",
};

const faceSteps = makeFaceSteps((count, number, corners) => ({
  title: nameFace(count, number),
  text: [
    `Tiens-le pour que les autocollants gris de ces coins regardent par là : ${corners
      .map(({ place, side }) => `${CORNER_NAMES[place]}, ${SIDE_NAMES[side]}`)
      .join(" ; ")}.`,
    "Tous les autres autocollants gris sont déjà en haut.",
  ],
  notes: ["Tout le haut est gris !"],
}));

const pickFaces = (names) =>
  Object.fromEntries(names.map((name) => [name, faceSteps[name]]));

export const minxLessons = {
  minxMeet: {
    title: "Découvre le Megaminx",
    steps: {
      shape: {
        title: "Douze faces",
        text: [
          "Voici le Megaminx. Il a 12 faces avec 5 coins chacune, et 12 couleurs.",
          "Il a l'air bien plus difficile qu'un cube, mais c'est son grand frère. Il tourne de la même façon, et tu le résous avec des astuces que tu connais du 3x3.",
          "C'est seulement plus long, car il y a plus de pièces. Tu sais déjà résoudre un 3x3 ? Alors tu peux y arriver. Sinon, apprends-le d'abord.",
        ],
      },
      edges: {
        title: "Les 30 arêtes",
        text: [
          "Maintenant, seules les arêtes ont leurs couleurs. Une arête a 2 autocollants, comme sur un cube.",
          "Sa place est entre les deux centres de ses couleurs.",
        ],
      },
      corners: {
        title: "Les 20 coins",
        text: [
          "Et voici les coins, avec 3 autocollants chacun. Trois faces s'y rejoignent, comme sur un cube.",
          "C'est pour cela que les mouvements d'un cube marchent ici aussi.",
        ],
      },
      centres: {
        title: "Les 12 centres",
        text: [
          "Un centre a 1 autocollant, et il ne quitte jamais sa place. Il te dit donc la couleur de sa face.",
          "Faces opposées : gris et blanc, vert clair et vert foncé, rose et violet, orange et rouge, crème et jaune, bleu clair et bleu foncé.",
        ],
      },
      hold: {
        title: "Comment le tenir",
        text: [
          "Tiens le blanc en bas et le gris en haut. Ici, le vert clair est devant, le rose à droite et l'orange à gauche.",
          "Sous la face avant, tu vois encore deux faces : le bleu foncé à droite, et le jaune à gauche. Elles penchent vers le bas, et tu en auras souvent besoin.",
          "Sur le tien, certaines couleurs sont ailleurs ? Ça ne change rien : commence par le blanc, et compare toujours avec les centres.",
        ],
      },
      quiz,
    },
  },
  minxMoves: {
    title: "Lis les mouvements",
    steps: {
      letters: {
        title: "Quatre lettres que tu connais",
        text: [
          "`U` est le haut (up), `F` la face avant (front), `R` la droite (right) et `L` la gauche (left), comme sur un cube.",
          "La lettre seule tourne la face dans le sens des aiguilles d'une montre, si tu la regardes bien en face. Avec un `'`, elle tourne dans l'autre sens.",
        ],
        notes: [
          "`U` tourne le haut. `U'` le ramène.",
          "`F` tourne la face avant. `F'` la ramène.",
          "`R` tourne la face de droite. `R'` la ramène.",
          "`L` tourne la face de gauche. `L'` la ramène.",
        ],
      },
      lower: {
        title: "Deux lettres pour les autres faces",
        text: [
          "Un Megaminx a plus de faces, donc certaines ont deux lettres. `DR` est une seule face : en bas à droite (down right). `DL` est en bas à gauche.",
          "`BR` et `BL` sont derrière, à droite et à gauche (B comme back). Tu n'en as besoin que de temps en temps.",
        ],
        notes: [
          "`DR` tourne la face en bas à droite. `DR'` la ramène.",
          "`DL` tourne la face en bas à gauche. `DL'` la ramène.",
          "`BR` tourne la face de derrière à droite.",
          "`BL` tourne la face de derrière à gauche.",
        ],
      },
      five: {
        title: "Un tour complet en cinq fois",
        text: [
          "Une face a 5 coins. Un mouvement est donc plus petit que sur un cube, et il faut 5 mouvements pour que tout soit comme avant.",
        ],
        notes: [
          "Un.",
          "Deux.",
          "Trois.",
          "Quatre : il en manque un.",
          "Cinq : résolu.",
        ],
      },
      double: {
        title: "Tourner deux fois",
        text: [
          "`R2`, c'est `R` deux fois. Sur un cube, le sens ne compte pas. Ici, si.",
          "Il y a donc aussi `R2'` : deux fois dans l'autre sens.",
        ],
        notes: [
          "`R2` : deux fois dans le sens des aiguilles d'une montre.",
          "`R2'` : deux fois en arrière.",
        ],
      },
      whole: {
        title: "Tourne le Megaminx entier",
        text: [
          "Les petites lettres tournent le Megaminx entier dans tes mains. Rien ne se mélange.",
          "Tu as presque seulement besoin de `y` : il amène la face suivante devant, et le blanc reste en bas.",
        ],
        notes: [
          "`y` le tourne sur la table, comme `U` : la face de droite vient devant.",
          "`x` le tourne comme `R`.",
          "`z` le tourne comme `F`.",
        ],
      },
      quiz,
      practice: {
        title: "Ton premier mouvement",
        text: [
          "Ce Megaminx est à un mouvement de la fin. Quelle face ne va pas ? Tourne-la.",
          "Glisse le doigt sur une face, ou fais glisser avec la souris. Ou utilise les touches.",
          "Pas assez tourné ? Continue dans le même sens.",
        ],
      },
    },
  },
  minxStar: {
    title: "1. L'étoile blanche",
    steps: {
      goal: {
        title: "Le but",
        text: [
          "Tu regardes d'en dessous. Le centre blanc et les 5 arêtes blanches font une étoile.",
          "L'autre couleur de chaque arête doit aussi être bien placée : l'arête avec du blanc et du bleu foncé touche le centre bleu foncé.",
        ],
      },
      turn: {
        title: "Un mouvement suffit",
        text: [
          "Trouve une arête blanche. Amène-la sur la face de son autre couleur, pour que cette couleur touche son propre centre.",
          "Ici, elle y est déjà : le bleu foncé est sur la face bleu foncé, et le blanc est sur la face d'à côté. Tourne la face bleu foncé jusqu'à ce que le blanc rejoigne le blanc.",
        ],
        notes: ["`DR2'` : l'arête descend dans l'étoile."],
      },
      flipped: {
        title: "Le blanc du mauvais côté",
        text: [
          "Ici aussi, l'arête est sur la face bleu foncé, mais c'est l'autocollant blanc qui est dessus. Elle arriverait à l'envers dans l'étoile.",
          "Elle fait donc un petit voyage par la face d'à côté, et revient à l'endroit.",
        ],
        notes: [
          "`F'` la monte à droite.",
          "`R'` la redescend. Maintenant, le bleu foncé est sur le bleu foncé.",
          "`DR2` l'amène dans l'étoile.",
        ],
      },
      far: {
        title: "De loin",
        text: [
          "Les faces du haut sont encore libres. Tourne-les comme tu veux, jusqu'à ce que l'arête arrive sur la face de sa couleur.",
          "Regarde l'autocollant qui n'est pas blanc : c'est lui qui doit arriver sur sa propre face.",
        ],
        notes: [
          "`U2` l'amène devant.",
          "`F2` la descend vers la face bleu foncé, avec le bleu foncé dessus.",
          "`DR2'` l'amène dans l'étoile.",
        ],
      },
      stuck: {
        title: "Dans l'étoile, mais à l'envers ?",
        text: [
          "Fais-la sortir, puis remets-la.",
          "Les autres arêtes de l'étoile restent, car chaque face n'en a qu'une.",
        ],
        notes: [
          "`DR2` la fait sortir.",
          "`F'` la monte à droite.",
          "`R'` la redescend, à l'endroit.",
          "`DR2` la remet dans l'étoile.",
        ],
      },
      practice: {
        title: "Entraînement : une ou deux arêtes",
        text: [
          "Cherche l'arête blanche qui manque. Quelle face a son autre couleur ?",
          "Amène-la d'abord là, et tourne cette face seulement après.",
        ],
      },
      mixed: {
        title: "Entraînement : toute l'étoile",
        text: [
          "Maintenant les 5 arêtes, l'une après l'autre. Tourne le Megaminx avec `y` pour voir la face suivante.",
          "Fais-le glisser pour le regarder d'en dessous.",
        ],
      },
    },
  },
  minxCorners: {
    title: "2. Les coins blancs",
    steps: {
      goal: {
        title: "Le but",
        text: [
          "Maintenant les 5 coins blancs. Alors toute la face blanche est finie, et tout autour les couleurs sont bien placées.",
        ],
      },
      find: {
        title: "Quel coin va là ?",
        text: [
          "Regarde le coin le plus bas de la face avant. Juste en dessous, il y a un emplacement vide, entre les deux faces d'en bas. C'est là qu'on travaille, tout le temps.",
          "Ici, il faut le coin avec du blanc, du bleu foncé et du jaune. Il est juste au-dessus, dans le coin le plus bas de la face avant.",
          "S'il est ailleurs, les faces du haut l'amènent là. Elles sont toutes encore libres.",
        ],
      },
      right: {
        title: "Le blanc est à droite",
        text: [
          "Le coin est au-dessus de l'emplacement, et le blanc est sur la face en bas à droite. Alors fais `DR F DR'`.",
          "Tu le connais : c'est `R U R'` du cube, un étage plus bas. `DR` est ta main droite, et la face avant est ton haut.",
        ],
        notes: [
          "`DR` ouvre l'emplacement.",
          "`F` y amène le coin.",
          "`DR'` le referme. Le coin est dedans !",
        ],
      },
      left: {
        title: "Le blanc est à gauche",
        text: [
          "La même chose en miroir : le blanc est sur la face en bas à gauche. Alors fais `DL' F' DL`.",
        ],
        notes: [
          "`DL'` ouvre l'emplacement de l'autre côté.",
          "`F'` y amène le coin.",
          "`DL` le referme.",
        ],
      },
      front: {
        title: "Le blanc te regarde",
        text: [
          "Si le blanc est devant, le coin ne peut pas entrer tout de suite. Trois mouvements le pivotent d'abord, pour que le blanc soit à droite.",
          "Ensuite, il entre comme toujours.",
        ],
        notes: [
          "`DR F2 DR'` : le blanc ne te regarde plus.",
          "`F'` l'amène au-dessus de l'emplacement, avec le blanc à droite.",
          "`DR F DR'` : dedans !",
        ],
      },
      stuck: {
        title: "Dans un emplacement, mais mal placé ?",
        text: [
          "Un coin blanc peut déjà être en bas, mais mal orienté ou dans un mauvais emplacement. Alors les mêmes mouvements le font sortir.",
        ],
        notes: [
          "`DR F DR'` le fait sortir.",
          "`F'` le ramène au-dessus de l'emplacement, avec le blanc à droite.",
          "`DR F DR'` l'insère à l'endroit.",
        ],
      },
      practice: {
        title: "Entraînement : un coin",
        text: [
          "Il manque un coin blanc. Son emplacement n'est pas devant ? Tourne le Megaminx entier avec `y`.",
          "Regarde ensuite où est le blanc : à droite `DR F DR'`, à gauche `DL' F' DL`.",
        ],
      },
      mixed: {
        title: "Entraînement : tous les coins blancs",
        text: [
          "L'étoile est faite. Insère les 5 coins, l'un après l'autre. Amène l'emplacement suivant devant avec `y`.",
        ],
      },
    },
  },
  minxEdges: {
    title: "3. Les arêtes du bas",
    steps: {
      goal: {
        title: "Le but",
        text: [
          "Entre les faces d'en bas, il y a 5 arêtes. Après cela, la moitié du bas est presque finie.",
          "C'est l'étage du milieu du cube, encore un étage plus bas.",
        ],
      },
      find: {
        title: "Quelle arête va là ?",
        text: [
          "L'emplacement est sous la face avant, juste entre les deux faces d'en bas. Ici, il faut l'arête avec du bleu foncé et du jaune.",
          "Trouve-la : elle est sur la face avant, juste au-dessus du bleu foncé. Son autocollant bleu foncé est sur la face bleu foncé, et le jaune te regarde.",
          "Si elle est ailleurs, amène-la là avec les faces du haut.",
        ],
      },
      right: {
        title: "Elle va avec la face de droite",
        text: [
          "L'arête touche la face en bas à droite, et sa couleur y est bien placée. L'autre couleur, devant, dit où elle va : à gauche.",
          "Éloigne-la d'abord de là, puis fais deux petits groupes de trois mouvements.",
        ],
        notes: [
          "`F'` : loin de son but.",
          "`DL' F DL` : le coin de la face de gauche sort, à côté de son arête.",
          "`F` : retour.",
          "`DR F' DR'` : les deux entrent ensemble.",
        ],
      },
      left: {
        title: "Elle va avec la face de gauche",
        text: [
          "La même chose en miroir : l'arête touche la face en bas à gauche, et sa couleur y est bien placée.",
        ],
        notes: [
          "`F` : loin de son but.",
          "`DR F' DR'` : le coin sort, à côté de son arête.",
          "`F'` : retour.",
          "`DL' F DL` : les deux entrent ensemble.",
        ],
      },
      stuck: {
        title: "Dans un emplacement, mais mal placée ?",
        text: [
          "L'arête est dans son emplacement, mais à l'envers ? Ou dans un autre ? Alors fais une fois les mêmes mouvements. Ils insèrent n'importe quelle autre arête, et font sortir celle-ci.",
        ],
        notes: [
          "Fais-la sortir avec les mouvements pour la face de droite.",
          "`F2'` la ramène en bas à droite, à la face qui a sa couleur.",
          "Insère-la avec les mêmes mouvements.",
        ],
      },
      practice: {
        title: "Entraînement : une arête",
        text: [
          "Il manque une arête. Amène son emplacement sous la face avant avec `y`.",
          "Avec quelle face va-t-elle ? À droite : `F'`, `DL' F DL`, `F`, `DR F' DR'`. À gauche : `F`, `DR F' DR'`, `F'`, `DL' F DL`.",
        ],
      },
      mixed: {
        title: "Entraînement : toutes les arêtes du bas",
        text: [
          "Les 5 arêtes, l'une après l'autre. Ne t'inquiète pas si un coin déjà fini s'en va un moment : il revient.",
        ],
      },
    },
  },
  minxSides: {
    title: "4. Les cinq faces",
    steps: {
      goal: {
        title: "Le but",
        text: [
          "Maintenant on monte, face après face. Chacune des 5 faces du haut reçoit sa moitié du bas : une arête à gauche, un coin au milieu, et une arête à droite.",
          "C'est la partie la plus longue. Mais il n'y a rien de nouveau, seulement les astuces que tu connais.",
        ],
      },
      first: {
        title: "D'abord l'arête de gauche",
        text: [
          "La face avant est encore libre, donc c'est comme pour l'étoile blanche : amène l'arête sur la face avant, avec son autocollant vert clair devant.",
          "Tourne ensuite la face avant jusqu'à ce que l'arête soit en bas à gauche, là où est son autre couleur.",
        ],
        notes: [
          "`R` amène l'arête sur la face avant, avec le vert clair devant.",
          "`F2` la descend à gauche. Le jaune rejoint le jaune.",
        ],
      },
      corner: {
        title: "Ensuite le coin",
        text: [
          "L'emplacement du coin est tout en bas, et il n'y a pas la place pour travailler. Tourne donc la face avant, et l'emplacement monte à droite.",
          "Là, ça ressemble à un cube : l'emplacement est entre la face avant et la face de droite. Insère le coin avec `R U R'`, et ramène la face avant.",
          "Avant de commencer, le coin doit être sur la face avant, juste à droite de l'emplacement, avec le vert clair devant. Après le premier mouvement, il est au-dessus.",
        ],
        notes: [
          "`F'` : l'emplacement monte à droite.",
          "`R U R'` : le coin entre.",
          "`F` : tout revient.",
        ],
      },
      cornerFront: {
        title: "Le coin, dans l'autre sens",
        text: [
          "Le vert clair n'est pas devant, mais à droite ? Alors c'est la face avant elle-même qui ouvre l'emplacement : tourne-la deux fois.",
        ],
        notes: [
          "`F2'` : l'emplacement monte en haut à droite.",
          "`U'` y amène le coin.",
          "`F2` : les deux descendent.",
        ],
      },
      edge: {
        title: "Et l'arête de droite",
        text: [
          "La face avant tourne encore, pour que l'emplacement monte à droite. Puis viennent les mouvements de l'étage du milieu du cube.",
          "Ici, l'autocollant vert clair de l'arête est devant, donc elle va à droite : `U R U' R' U' F' U F`.",
        ],
        notes: [
          "`F'` : l'emplacement monte à droite.",
          "`U R U' R'`, puis `U' F' U F` : l'arête entre.",
          "`F` : tout revient. La face est finie !",
        ],
      },
      edgeTop: {
        title: "Le vert clair est en haut",
        text: [
          "L'autocollant vert clair est en haut, et le bleu foncé sur le côté ? Alors tourne le haut jusqu'à ce que l'arête soit au-dessus de la face de droite, et entre par là.",
        ],
        notes: [
          "`F'` : l'emplacement monte à droite.",
          "`U' F' U F`, puis `U R U' R'` : l'arête entre.",
          "`F` : tout revient.",
        ],
      },
      around: {
        title: "Et encore quatre fois",
        text: [
          "Tourne le Megaminx avec `y`, et fais pareil avec la face suivante : arête de gauche, coin, arête de droite.",
          "Fais le tour dans un seul sens. Les faces qui ne sont pas encore faites sont libres : utilise-les pour amener les pièces là où il te les faut.",
          "Une pièce est dans un mauvais emplacement ? Fais une fois les mouvements pour cet emplacement, et elle sort.",
        ],
      },
      practice: {
        title: "Entraînement : une pièce",
        text: [
          "Il manque une pièce d'une face. Amène cette face devant avec `y`.",
          "Une arête à gauche ? Seule la face avant tourne. Un coin ou une arête à droite ? `F'` d'abord, et `F` à la fin.",
        ],
      },
      mixed: {
        title: "Entraînement : les cinq faces",
        text: [
          "15 pièces, face après face. Prends ton temps. Tu peux t'arrêter et revenir, le Megaminx t'attend dans ta main.",
        ],
      },
    },
  },
  minxUpper: {
    title: "5. Les coins du haut",
    steps: {
      goal: {
        title: "Le but",
        text: [
          "Maintenant, ça ressemble de plus en plus à un cube. Entre deux faces du haut, il y a un coin en bas, et une arête au-dessus. D'abord viennent les 5 coins.",
          "À partir d'ici, seul le haut est libre.",
        ],
      },
      right: {
        title: "La couleur du bas est à droite",
        text: [
          "L'emplacement est devant à droite. Son coin a les couleurs de la face avant, de la face de droite, et de la face d'en bas entre les deux, ici le bleu foncé.",
          "Tourne le haut jusqu'à ce que le coin soit au-dessus de son emplacement. Le bleu foncé est à droite ? Alors `R U R'`.",
        ],
        notes: [
          "`R` ouvre l'emplacement.",
          "`U` y amène le coin.",
          "`R'` le referme.",
        ],
      },
      front: {
        title: "La couleur du bas est devant",
        text: [
          "Le bleu foncé est devant ? Alors la même chose en miroir : `F' U' F`.",
        ],
        notes: [
          "`F'` ouvre l'emplacement.",
          "`U'` y amène le coin.",
          "`F` le referme.",
        ],
      },
      top: {
        title: "La couleur du bas est en haut",
        text: [
          "Le bleu foncé est en haut ? Alors trois mouvements pivotent d'abord le coin, et il entre comme toujours.",
        ],
        notes: [
          "`R U2 R'` : maintenant, le bleu foncé n'est plus en haut.",
          "`U'` ramène le coin au-dessus de son emplacement.",
          "`R U R'` : dedans !",
        ],
      },
      practice: {
        title: "Entraînement : un coin",
        text: [
          "Il manque un des 5 coins. Amène son emplacement devant à droite avec `y`, et le coin au-dessus avec `U`.",
        ],
      },
      mixed: {
        title: "Entraînement : les cinq coins",
        text: [
          "Tous les 5. Un coin est dans un mauvais emplacement ? `R U R'` le fait sortir.",
        ],
      },
    },
  },
  minxRing: {
    title: "6. Les arêtes du haut",
    steps: {
      goal: {
        title: "Le but",
        text: [
          "Encore 5 arêtes, juste au-dessus des coins d'avant. C'est exactement l'étage du milieu d'un cube.",
          "Après cela, il ne reste que le haut.",
        ],
      },
      front: {
        title: "Elle va avec la face avant",
        text: [
          "Cherche en haut une arête sans gris. Tourne le haut jusqu'à ce que la couleur sur son côté soit au-dessus du centre de cette couleur, et tiens cette face devant.",
          "La couleur du dessus dit où elle va. Ici, c'est le rose, donc elle va à droite.",
        ],
        notes: [
          "`U` : loin de son but.",
          "`R U' R'` : le coin sort, à côté de son arête.",
          "`U'` : retour.",
          "`F' U F` : les deux entrent ensemble.",
        ],
      },
      top: {
        title: "Elle va avec la face de droite",
        text: [
          "La même chose en miroir : l'arête va avec la face de droite, et sa place est à gauche, donc devant.",
        ],
        notes: [
          "`U'` : loin de son but.",
          "`F' U F` : le coin sort, à côté de son arête.",
          "`U` : retour.",
          "`R U' R'` : les deux entrent ensemble.",
        ],
      },
      practice: {
        title: "Entraînement : une arête",
        text: [
          "Il manque une arête. Elle va avec la face avant et part à droite : `U R U' R' U' F' U F`. Elle va avec la face de droite et part devant : `U' F' U F U R U' R'`.",
        ],
      },
      mixed: {
        title: "Entraînement : toutes les arêtes du haut",
        text: [
          "Les 5 arêtes. Toutes les arêtes d'en haut ont du gris ? Alors l'une d'elles est dans un mauvais emplacement. Fais une fois les mouvements pour cet emplacement, et elle sort.",
        ],
      },
    },
  },
  minxTopStar: {
    title: "7. L'étoile grise",
    steps: {
      goal: {
        title: "Le but",
        text: [
          "Il ne reste que le dernier étage. D'abord, les 5 arêtes du haut doivent montrer du gris. Ça fait une étoile grise.",
          "Sur les côtés, leurs couleurs n'ont pas encore besoin d'aller. Et ne regarde pas les coins : ils viennent plus tard.",
          "Il y a toujours 0, 2 ou 4 arêtes qui ne sont pas grises en haut.",
        ],
      },
      apart: {
        title: "Deux mauvaises, une bonne entre elles",
        text: [
          "Deux arêtes ne sont pas grises en haut, et il y en a une bonne entre elles. Tiens l'une des deux devant, et l'autre derrière à droite.",
          "Puis viennent les mouvements de la croix jaune d'un cube : `F`, `R U R' U'`, `F'`.",
        ],
        notes: [
          "`F` ouvre.",
          "`R U R' U'` au milieu.",
          "`F'` referme. L'étoile est là !",
        ],
      },
      beside: {
        title: "Deux mauvaises, côte à côte",
        text: [
          "Les deux mauvaises sont côte à côte. Tiens-les devant et à droite.",
          "Maintenant, c'est `U` qui vient d'abord au milieu : `F`, `U R U' R'`, `F'`.",
        ],
        notes: [
          "`F` ouvre.",
          "`U R U' R'` au milieu.",
          "`F'` referme. L'étoile est là !",
        ],
      },
      four: {
        title: "Quatre sont mauvaises",
        text: [
          "Une seule arête est grise en haut. Fais l'un des deux, et deux de plus deviennent bonnes. Regarde alors de nouveau : c'est un des cas que tu connais.",
        ],
        notes: [
          "Ici, la bonne est à gauche. `F R U R' U' F'` : maintenant, trois sont bonnes.",
          "Les deux mauvaises sont côte à côte. Tiens-les devant et à droite, et fais `F U R U' R' F'`.",
        ],
      },
      practice: {
        title: "Entraînement : un algorithme",
        text: [
          "Quelles sont les deux mauvaises arêtes ? Y a-t-il une bonne entre elles, ou sont-elles côte à côte ? Tiens-le comme il faut, et vas-y.",
        ],
      },
      mixed: {
        title: "Entraînement : l'étoile grise",
        text: [
          "Maintenant avec n'importe quel cas, même avec quatre mauvaises. Parfois, il faut deux algorithmes.",
        ],
      },
    },
  },
  minxTopEdges: {
    title: "8. Place les arêtes grises",
    steps: {
      goal: {
        title: "Le but",
        text: [
          "Les 5 arêtes grises sont au-dessus du centre de leur autre couleur. L'étoile reste, seules les places changent.",
        ],
      },
      look: {
        title: "Lesquelles sont bien placées ?",
        text: [
          "Tourne le haut, et compte combien d'arêtes ont la couleur du centre en dessous d'elles. Arrête-toi là où il y en a le plus.",
          "Ici, deux sont bien placées, et elles sont côte à côte : devant et à gauche.",
        ],
      },
      once: {
        title: "Deux côte à côte sont en place",
        text: [
          "Tiens les deux qui sont bien placées devant et à gauche. Les trois autres échangent leurs places : `R U R'`, `U`, `R U2' R'`.",
        ],
        notes: [
          "`R U R'`.",
          "`U`.",
          "`R U2' R'`. Attention : ici, le haut tourne deux fois en arrière. Les cinq sont en place !",
        ],
      },
      twice: {
        title: "Pas comme ça ? Fais-le deux fois",
        text: [
          "Deux arêtes en place qui ne sont pas côte à côte, ou moins que ça ? Alors fais l'algorithme depuis n'importe quelle face. Ensuite, tourne le haut et regarde de nouveau.",
          "Deux fois suffisent presque toujours, et trois fois toujours.",
        ],
        notes: [
          "Une fois : maintenant, il y en a plus qui vont ensemble.",
          "Tourne le Megaminx pour que les deux bonnes soient devant et à gauche, et fais-le encore.",
          "Tourne le haut jusqu'à ce qu'elles soient toutes en place.",
        ],
      },
      practice: {
        title: "Entraînement : un algorithme",
        text: [
          "Deux arêtes côte à côte sont en place. Tiens-les devant et à gauche, et fais `R U R' U R U2' R'`.",
        ],
      },
      mixed: {
        title: "Entraînement : placer les cinq",
        text: [
          "Tourne d'abord le haut et compte. Tu peux faire l'algorithme aussi souvent qu'il le faut.",
        ],
      },
    },
  },
  minxTopCorners: {
    title: "9. Les derniers coins à leur place",
    steps: {
      goal: {
        title: "Le but",
        text: [
          "Maintenant, chaque coin va à sa place, entre les centres de ses couleurs.",
          "Il peut encore y être mal orienté. Seules les trois couleurs comptent, où qu'elles soient.",
        ],
      },
      look: {
        title: "Lesquels sont à leur place ?",
        text: [
          "Regarde chaque coin du haut : ses couleurs sont-elles celles des trois faces autour de lui ? Alors il est à sa place, même s'il est mal orienté.",
          "Ici, le coin de derrière et celui de droite sont à leur place. Les trois autres non.",
        ],
      },
      once: {
        title: "Trois échangent leurs places",
        text: [
          "Tiens les deux qui sont à leur place derrière et à droite. Fais ensuite `U' R' U L`, `U' R U L'`.",
          "Sur un cube, les mouvements sont un peu différents. Ceux-ci sont faits pour le Megaminx.",
        ],
        notes: [
          "`U' R' U L` : la droite, puis la gauche.",
          "`U' R U L'` : les mêmes faces encore, dans l'autre sens. Les cinq sont à leur place !",
        ],
      },
      again: {
        title: "Pas encore ? Encore une fois",
        text: [
          "Parfois, les trois tournent dans le mauvais sens. Alors fais-le une deuxième fois depuis la même face.",
          "Aucun ou un seul est à sa place ? Fais-le depuis n'importe quelle face, et regarde de nouveau.",
        ],
        notes: [
          "Une fois : pas encore bon.",
          "Deux fois : les cinq sont à leur place.",
        ],
      },
      practice: {
        title: "Entraînement : un algorithme",
        text: [
          "Trouve les deux coins côte à côte qui sont à leur place. Tiens-les derrière et à droite, et fais `U' R' U L U' R U L'`.",
        ],
      },
      mixed: {
        title: "Entraînement : tous à leur place",
        text: [
          "Regarde, tiens-le comme il faut, et fais l'algorithme jusqu'à ce que les cinq coins soient à leur place.",
        ],
      },
    },
  },
  minxTwist: {
    title: "10. Oriente les derniers coins",
    steps: {
      goal: {
        title: "Le but",
        text: [
          "Tous les coins sont à leur place. Maintenant, chacun doit montrer du gris en haut. Alors le Megaminx est résolu !",
          "Ça marche comme à la fin d'un cube, avec quatre mouvements encore et encore.",
        ],
      },
      four: {
        title: "Quatre mouvements",
        text: [
          "Tiens un coin mal orienté devant à droite. Fais ensuite `R' DR' R DR`, jusqu'à ce que le gris soit en haut.",
          "Ici, le gris est à droite, donc il faut deux fois. En bas, beaucoup de choses se mélangent. C'est normal pour l'instant.",
        ],
        notes: [
          "`R' DR' R DR` : une fois.",
          "`R' DR' R DR` : deux fois. Le gris est en haut !",
        ],
      },
      more: {
        title: "Le gris est devant",
        text: ["Si le gris est devant, il faut quatre fois."],
        notes: [
          "Une fois.",
          "Deux fois.",
          "Trois fois.",
          "Quatre fois : le gris est en haut.",
        ],
      },
      next: {
        title: "Le coin suivant",
        text: [
          "Maintenant, la règle la plus importante : ne tourne pas le Megaminx entier. Tourne seulement le haut, jusqu'à ce que le prochain coin mal orienté soit devant à droite.",
          "Refais ensuite les mêmes quatre mouvements. Quand le dernier coin est bon, tout ce qui est en bas est bon aussi. Ramène le haut, et c'est fini !",
        ],
        notes: [
          "Le premier coin : `R' DR' R DR`.",
          "Et encore une fois. Le gris est en haut.",
          "Seul le haut tourne : `U'`.",
          "Le deuxième coin. Le gris est devant, donc il faut quatre fois.",
          "Deux fois.",
          "Trois fois.",
          "Quatre fois. Tout est de nouveau bon en bas !",
          "Ramène le haut : résolu !",
        ],
      },
      practice: {
        title: "Entraînement : deux ou trois coins",
        text: [
          "Commence par n'importe quel coin mal orienté, devant à droite. Finis toujours les quatre mouvements, et tourne le haut seulement après.",
        ],
      },
      mixed: {
        title: "Entraînement : la dernière étape",
        text: [
          "Maintenant avec n'importe quel cas. Perdu au milieu ? L'ampoule t'aide.",
        ],
      },
    },
  },
  minxSolve: {
    title: "Résous un Megaminx entier",
    steps: {
      full: {
        title: "Tout ensemble",
        text: [
          "L'étoile, les coins blancs, les arêtes du bas, les cinq faces, les coins et les arêtes du haut, puis la face grise en quatre parties.",
          "Ça fait environ 300 mouvements, alors prends ton temps. Tu vois en bas où tu en es. Personne n'est rapide la première fois !",
        ],
      },
    },
  },

  minxPairs: {
    title: "Deux pièces à la fois",
    steps: {
      goal: {
        title: "Le but",
        text: [
          "Jusqu'ici, un coin et l'arête à côté de lui entraient l'un après l'autre. À partir de maintenant, ils entrent ensemble, comme une paire. Ça économise environ 100 mouvements.",
          "D'abord sur la face blanche : le coin et l'arête au-dessus. C'est la même idée que les paires d'un cube (F2L), un étage plus bas.",
        ],
      },
      ready: {
        title: "Une paire toute prête",
        text: [
          "Le coin et son arête sont côte à côte sur la face avant, et leurs couleurs vont ensemble. À deux, ils sont comme une seule longue pièce.",
          "Ouvre l'emplacement, amènes-y la paire, et referme : `DR F' DR'`.",
        ],
        notes: ["`DR F' DR'` : les deux sont dedans !"],
      },
      readyLeft: {
        title: "Une paire prête de l'autre côté",
        text: ["La même chose en miroir : `DL' F DL`."],
        notes: ["`DL' F DL` : les deux sont dedans !"],
      },
      join: {
        title: "Former une paire",
        text: [
          "Le plus souvent, les deux ne sont pas encore ensemble. Alors ouvre une face, et tourne la face avant pour que l'arête vienne à côté de son coin. Referme, et la paire est prête.",
          "N'apprends pas ça par cœur. Va lentement, et regarde les deux pièces.",
        ],
        notes: [
          "`DR F2' DR'` : l'arête vient à côté de son coin. Maintenant, ils forment une paire.",
          "`F2` amène la paire à sa place.",
          "`DR F' DR'` : dedans !",
        ],
      },
      practice: {
        title: "Entraînement : une paire prête",
        text: [
          "La paire est prête, ou il lui faut un mouvement. Amène son emplacement sous la face avant avec `y`, et insère-la.",
        ],
      },
      sides: {
        title: "Pareil sur les cinq faces",
        text: [
          "L'arête de gauche entre seule, comme avant. Mais le coin et l'arête de droite entrent comme une paire.",
          "Tourne la face avant avec `F'`, insère la paire comme sur un cube, et ramène-la.",
        ],
        notes: [
          "`F'` : l'emplacement monte à droite.",
          "`R U' R'` : la paire entre.",
          "`F` : tout revient.",
        ],
      },
      upper: {
        title: "Et dans la rangée du haut",
        text: [
          "Ici, seul le haut est libre, comme sur un cube. Tout ce que tu sais des paires d'un cube marche ici sans rien changer.",
        ],
        notes: ["`R U' R'` : les deux sont dedans !"],
      },
      mixedSides: {
        title: "Entraînement : des cinq faces jusqu'au haut",
        text: [
          "La moitié du bas est faite. Maintenant les cinq faces, puis la rangée du haut, avec des paires partout où tu peux.",
        ],
      },
      mixed: {
        title: "Entraînement : les paires de la face blanche",
        text: [
          "L'étoile blanche est faite. Insère 5 paires, l'une après l'autre. Cherche la paire suivante pendant que tu en insères une.",
        ],
      },
    },
  },
  minxFace: {
    title: "Le haut gris, partie 1",
    steps: {
      idea: {
        title: "Un algorithme pour tous les coins",
        text: [
          "L'étoile grise est là. Jusqu'ici, tu orientais les coins un par un, tout à la fin. Maintenant, un seul algorithme les oriente tous d'un coup.",
          "Il y a 16 cas. Ne les apprends pas tous à la fois : commence par les 5 courts. C'est le Sune du cube, et ses frères.",
          "Le cas n'est pas encore là ? Fais n'importe lequel des cinq, et l'un d'eux vient bientôt. Ou utilise les quatre mouvements d'avant.",
        ],
      },
      ...pickFaces(["three1", "three2", "three3", "three4", "two1"]),
      practice: {
        title: "Entraînement : les cinq courts",
        text: [
          "Regarde où sont les autocollants gris des coins. Tiens-le comme il faut, et fais l'algorithme.",
        ],
      },
      mixed: {
        title: "Entraînement : n'importe quel cas",
        text: [
          "Chacun des 16 cas peut venir. Tu le connais ? Un algorithme. Tu ne le connais pas ? Fais-en un court, et regarde de nouveau.",
        ],
      },
    },
  },
  minxFaceMore: {
    title: "Le haut gris, partie 2",
    steps: {
      ...pickFaces(["two2", "two3", "two4", "four1", "four2", "four3"]),
      practice: {
        title: "Entraînement : ces six-là",
        text: [
          "Ces six cas, depuis n'importe quelle face. Tiens-le comme il faut, et fais l'algorithme.",
        ],
      },
    },
  },
  minxFaceLast: {
    title: "Le haut gris, partie 3",
    steps: {
      ...pickFaces(["four4", "four5", "four6", "five1", "five2"]),
      practice: {
        title: "Entraînement : les 16",
        text: [
          "Tous les 16 cas. L'entraîneur dans l'onglet « S'entraîner » ramène ceux que tu ne connais pas encore bien.",
        ],
      },
    },
  },
  minxLastCorners: {
    title: "Les coins échangent leurs places",
    steps: {
      goal: {
        title: "Le but",
        text: [
          "Tout le haut est gris. Maintenant, les coins vont à leur place, tous à la fois, et restent gris.",
          "Regarde chaque face : les deux coins y montrent-ils la même couleur ? C'est une paire. On ne regarde pas encore les arêtes.",
        ],
      },
      short: {
        title: "Deux paires",
        text: [
          "Deux faces ont une paire. Tiens ces faces à gauche et derrière à droite. Fais ensuite `R2 U2' R2' U' R2 U2' R2'`.",
          "Ce sont seulement sept mouvements : deux, deux, deux, un, deux, deux, deux.",
        ],
        notes: [
          "Tous les coins sont bien placés. À la fin, tourne seulement le haut, s'il le faut.",
        ],
      },
      long: {
        title: "Aucune paire",
        text: [
          "Aucune face n'a de paire. Cherche alors deux faces côte à côte, où les deux couleurs sont voisines sur le Megaminx. Tiens-les à droite et derrière à droite.",
          "Il n'y a pas de faces comme ça ? Alors fais-le depuis n'importe quelle face, et regarde de nouveau.",
        ],
        notes: [
          "`R U2' R U2 R' U R U2 R' U2' R'` : tous les coins sont bien placés.",
        ],
      },
      practice: {
        title: "Entraînement : les deux cas",
        text: [
          "Compte d'abord les paires. Deux paires : le court. Aucune : le long.",
        ],
      },
      mixed: {
        title: "Entraînement : n'importe quel cas",
        text: [
          "Parfois, il faut deux algorithmes. Tourne le haut à la fin, jusqu'à ce que les coins aillent avec les faces.",
        ],
      },
    },
  },
  minxLastEdges: {
    title: "Les dernières arêtes",
    steps: {
      goal: {
        title: "Le but",
        text: [
          "Il ne reste que les 5 arêtes du haut. Elles échangent leurs places, et rien d'autre ne bouge.",
          "Regarde d'abord lesquelles sont déjà en place : deux, une, ou aucune.",
        ],
      },
      one: {
        title: "Deux en place : devant et à gauche",
        text: [
          "Deux arêtes côte à côte sont en place. Tiens-les devant et à gauche. La place de l'arête de droite est derrière à droite.",
        ],
        notes: [
          "Les trois autres échangent leurs places. Le dernier mouvement ramène les coins.",
        ],
      },
      two: {
        title: "Deux en place : les deux de derrière",
        text: [
          "C'est la bonne façon de le tenir pour l'autre sens. Tiens les deux qui sont en place derrière, à droite et à gauche. La place de l'arête de devant est à gauche.",
        ],
        notes: ["Les trois de devant échangent leurs places : résolu !"],
      },
      three: {
        title: "Aucune en place, celle de devant va derrière à gauche",
        text: [
          "Aucune arête n'est en place. Tiens-le pour que la place de l'arête de devant soit derrière à gauche, et celle de l'arête de gauche à droite.",
        ],
        notes: ["Les cinq échangent leurs places d'un coup."],
      },
      four: {
        title: "Aucune en place, celle de devant va derrière à droite",
        text: [
          "Aucune arête n'est en place. Tiens-le pour que la place de l'arête de devant soit derrière à droite, et celle de l'arête de droite devant.",
        ],
        notes: ["Les cinq échangent leurs places d'un coup."],
      },
      twice: {
        title: "Tous les autres cas : deux fois",
        text: [
          "Il y a plus de cas que ces quatre-là. Alors fais le premier algorithme depuis n'importe quelle face. Après cela, c'est presque toujours un cas que tu connais.",
        ],
        notes: [
          "Une fois : maintenant, deux arêtes sont en place.",
          "Tiens-les comme il faut, et fais-le encore une fois : résolu !",
        ],
      },
      practice: {
        title: "Entraînement : les quatre algorithmes",
        text: [
          "Combien d'arêtes sont en place ? Tiens-le comme il faut, et fais l'algorithme.",
        ],
      },
      mixed: {
        title: "Entraînement : n'importe quel cas",
        text: [
          "La toute dernière étape, comme elle vient. Un ou deux algorithmes.",
        ],
      },
    },
  },
  minxSolveFaster: {
    title: "Résous un Megaminx plus vite",
    steps: {
      full: {
        title: "Tout ensemble",
        text: [
          "L'étoile, les paires de la face blanche, les cinq faces, les paires de la rangée du haut, l'étoile grise, puis trois algorithmes.",
          "Tes mouvements et ta plus longue pause s'affichent en bas. Moins de 200 mouvements, c'est très bien. Cherche la paire suivante pendant que tes mains tournent encore.",
        ],
      },
    },
  },
};

export const ownMinx = {
  sideTitle: (number, side) => `Face ${number} sur 12 : ${side}`,
  sides: {
    U: "Gris",
    F: "Vert clair",
    R: "Rose",
    C: "Crème",
    G: "Bleu clair",
    L: "Orange",
    H: "Bleu foncé",
    K: "Rouge",
    B: "Vert foncé",
    N: "Violet",
    J: "Jaune",
    D: "Blanc",
  },
  colours: {
    F: "Vert foncé",
    B: "Bleu foncé",
    grey: "Gris",
    pink: "Rose",
    cream: "Crème",
    lightBlue: "Bleu clair",
    lightGreen: "Vert clair",
    purple: "Violet",
  },
  howToHold: {
    U: "Le centre de chaque face est déjà là. Commence par la face grise : elle te regarde, et le vert clair est en dessous.",
    F: "La face vert clair te regarde, avec le gris en haut.",
    R: "Tourne le Megaminx entier vers la gauche. La face rose te regarde, et le gris reste en haut.",
    C: "Encore vers la gauche. La face crème te regarde, et le gris reste en haut.",
    G: "Encore vers la gauche. La face bleu clair te regarde, et le gris reste en haut.",
    L: "Encore vers la gauche. La face orange te regarde, et le gris reste en haut.",
    H: "Maintenant les faces d'en bas. La face bleu foncé te regarde, avec le blanc en dessous.",
    K: "Tourne-le vers la gauche. La face rouge te regarde, et le blanc reste en dessous.",
    B: "Encore vers la gauche. La face vert foncé te regarde, et le blanc reste en dessous.",
    N: "Encore vers la gauche. La face violette te regarde, et le blanc reste en dessous.",
    J: "Encore vers la gauche. La face jaune te regarde, et le blanc reste en dessous.",
    D: "Et enfin la face blanche. Elle te regarde, et le vert foncé est en dessous.",
  },
  confirmClear: "Enlever toutes les couleurs de ce Megaminx ?",
  solveNow: "Compare-le avec ton Megaminx, puis résous-le.",
  problems: {
    tooMany: (colour, count, needed) =>
      `${colour} : cette couleur est là ${count} fois, mais il en faut ${needed}. Compare encore chaque face avec ton Megaminx.`,
    noSuchPiece:
      "Les autocollants marqués ont des couleurs qui ne sont jamais ensemble comme ça sur une pièce. Compare-les encore avec ton Megaminx. Si toute une face est tournée, touche « Tourner cette face ». Si les centres du tien sont ailleurs qu'ici, l'application ne peut pas encore le résoudre.",
    twice:
      "Deux des pièces marquées ont les mêmes couleurs, mais chaque pièce n'existe qu'une fois. Compare-les encore avec ton Megaminx.",
    flippedEdge:
      "Toutes les pièces sont là, mais une arête est à l'envers, et aucun mouvement ne peut faire ça. Compare encore chaque face avec ton Megaminx. Si tout est juste, quelqu'un l'a démonté. Retire n'importe quelle arête, retourne-la, et remets-la.",
    twistedCorner:
      "Toutes les pièces sont là, mais un coin est mal orienté, et aucun mouvement ne peut faire ça. Compare encore chaque face avec ton Megaminx. Si tout est juste, pivote n'importe quel coin à la main, et corrige ses couleurs ici.",
    swappedPieces:
      "Toutes les pièces sont là, mais deux d'entre elles ont échangé leurs places, et aucun mouvement ne peut faire ça. Compare encore chaque face avec ton Megaminx. Si tout est juste, quelqu'un l'a démonté et remonté autrement.",
  },
  finished:
    "Ce Megaminx est résolu. Pour en résoudre un autre, change les couleurs.",
  check: {
    holdMiniAtStart:
      "Tiens ton Megaminx avec le gris en haut, le blanc en bas et le vert clair devant, comme au début.",
    holdMini: "Tiens ton Megaminx de la même façon que celui-ci.",
    look: "Compare toutes les faces que tu vois. Le bouton à côté du Megaminx montre les autres.",
    lostTitle: "Alors on repart de ton Megaminx",
    lostWithoutCentres:
      "Ce n'est pas grave. Entre encore toutes les couleurs, et l'application trouve le chemin à partir de là.",
  },
};
