// The French words of the lessons about a Skewb, which belong to fr.js.
import { quiz as quizOfCube } from "./frQuestions.js";

const KINDS = {
  3: "C'est un coin : il a 3 autocollants.",
  1: "C'est un centre : il a seulement 1 autocollant, le grand carré.",
};

const sayKind = ({ count }) => KINDS[count];

export const skewbQuestions = {
  skewbCorner: {
    ask: "Touche un coin.",
    right: "Oui ! Un coin a 3 autocollants, et il y a 8 coins.",
    wrong: sayKind,
  },
  skewbCentre: {
    ask: "Touche un centre.",
    right: "Oui ! Un centre est le grand carré au milieu d'un côté.",
    wrong: sayKind,
  },
  skewbTurns: {
    ask: ({ letter }) => `Touche le coin autour duquel \`${letter}\` tourne.`,
    right: ({ letter }) => `Oui ! \`${letter}\` tourne autour de ce coin.`,
    wrong:
      "Pas celui-là. `R` est en bas à droite (right), `L` en bas à gauche (left), et `U` en haut derrière (up).",
  },
  skewbStays: {
    ask: "Touche le coin qui ne bouge jamais, quoi que tu tournes.",
    right:
      "Oui ! C'est le coin pointé vers toi, entre la face avant, le côté droit et le haut.",
    wrong: "Pas celui-là. Cherche le coin qui est pointé vers toi.",
  },
};

export const skewbExplanations = {
  skewbFirst: () =>
    "Tiens le centre blanc en bas. Il faut ensuite un coin blanc à côté de lui, aussi avec le blanc en bas. `U` ou `U'` en fait descendre un derrière.",
  skewbFromFront: () =>
    "L'emplacement vide est en bas devant. Son coin est en haut à gauche, et son autocollant blanc est devant : `R U' R'`.",
  skewbFromRight: () =>
    "L'emplacement vide est en bas devant. Son coin est en haut à droite, et son autocollant blanc est à droite : `L' U L`.",
  skewbFromLeft: () =>
    "L'emplacement vide est en bas devant. Son coin est en haut à gauche, et son autocollant blanc est à gauche : `L' U' L`.",
  skewbFromBack: () =>
    "L'emplacement vide est en bas devant. Son coin est en haut à droite, et son autocollant blanc est derrière : `R U R'`.",
  skewbOut: () =>
    "Ce coin blanc ne peut pas entrer tout de suite : il est déjà dans un emplacement du bas, ou son autocollant blanc est en haut. Trois mouvements changent cela, puis on regarde de nouveau.",
  skewbTurnCorners: () =>
    "Tiens le jaune devant. Tourne le Skewb comme une roue, jusqu'à voir du jaune sur le dessus en haut à gauche, et du jaune sur le côté droit en bas à droite. Puis fais `L R' L' R`, `z2`, `R' L R L'`.",
  skewbTopCentre: () =>
    "Tiens le côté jaune devant et le centre jaune en haut. `L R L' R'`, `z2`, `R L R' L'` l'amène devant.",
  skewbSideCentres: () =>
    "Un de ces centres est bon : tiens-le derrière, avec le blanc et le jaune à gauche et à droite. Le centre du haut va devant. Alors `L R L' R'`, `z2`, `R L R' L'` les finit tous.",
  skewbNoneRight: () =>
    "Aucun des 4 centres des côtés n'est bon. Tiens le blanc et le jaune à gauche et à droite, et fais une fois `L R L' R'`, `z2`, `R L R' L'`. Ensuite, l'un d'eux est bon.",
  skewbTwistFour: () =>
    "Aucun autocollant jaune des coins n'est en haut : les quatre sont donc mal orientés. Le blanc reste en bas. Tiens à gauche le côté qui a deux autocollants jaunes, et fais `R U' R' B`. Puis `x` remet le blanc en bas.",
  skewbTwistTwo: () =>
    "Deux coins ont du jaune en haut, et les deux autres sont mal orientés. Le blanc reste en bas. Tiens-le pour que les deux autocollants jaunes de ceux-là soient tournés vers toi. Puis fais `R U' R' B` suivi de `x`, deux fois.",
  skewbRow: () =>
    "Les trois centres mal placés sont en ligne autour du Skewb. Tiens devant celui du milieu de la ligne, et en haut celui qui doit aller devant. Alors `L R L' R'`, `z2`, `R L R' L'` finit tout.",
  skewbSwapFront: () =>
    "Un centre des côtés est bon, et quatre centres sont mal placés. Tiens le bon devant, avec le centre jaune à gauche. Alors `R U L U' L' U' R' U` finit tout.",
  skewbSwapRight: () =>
    "Un centre des côtés est bon, et quatre centres sont mal placés. Tiens le bon à droite, avec le centre jaune derrière. Alors `L' U' R' U R U L U'` finit tout.",
  skewbSwapTwice: () =>
    "Un centre des côtés est bon, et le centre jaune est à l'opposé. Ici, il faut deux algorithmes. Tiens le bon devant et fais `R U L U' L' U' R' U`. Le jaune est alors juste à côté de lui, et un seul autre finit tout.",
  skewbOpposite: () =>
    "Le centre jaune est bon, et chaque centre des côtés va sur le côté opposé. Ici, il faut deux algorithmes. Tiens-le comme ça et fais `L R L' R'`, `z2`, `R L R' L'`. Ensuite, un seul autre finit tout.",
  skewbOneMore: () =>
    "Ici, il faut deux algorithmes. Tiens-le pour que le centre du haut soit celui qui va devant, et fais `L R L' R'`, `z2`, `R L R' L'`. Ensuite, un seul autre finit tout.",
};

const quiz = {
  ...quizOfCube,
  text: [
    "Réponds en touchant le Skewb. Fais-le glisser pour regarder les autres côtés. Prends ton temps : une mauvaise réponse n'est pas grave.",
  ],
};

const FOUR_TURN_FOUR =
  "Tu vois ? Quatre mouvements, un demi-tour comme une roue, et les mêmes quatre mouvements à l'envers.";

export const skewbLessons = {
  skewbMeet: {
    title: "Découvre le Skewb",
    steps: {
      shape: {
        title: "Un cube qui tourne de travers",
        text: [
          "Voici le Skewb. Il a 6 couleurs comme un cube, mais il est coupé autrement : en biais, en passant par son milieu.",
          "Il ne tourne donc pas ses côtés. Il tourne autour de ses coins, et ça a l'air fou au début.",
          "Il est plus facile qu'il n'en a l'air : quelques mouvements courts suffisent. Tu en as un vrai ? Prends-le en main et compare.",
        ],
      },
      corners: {
        title: "Les 8 coins",
        text: [
          "Maintenant, seuls les coins ont leurs couleurs. Il y en a 8, avec 3 autocollants chacun.",
          "Les couleurs d'un coin restent toujours ensemble. Elles te disent donc où il va.",
        ],
      },
      centres: {
        title: "Les 6 centres",
        text: [
          "Les grands carrés sont les centres. Chacun a seulement 1 autocollant.",
          "Attention si tu connais le cube normal : là-bas, les centres ne bougent jamais. Sur un Skewb, ils voyagent d'un côté à l'autre.",
        ],
      },
      hold: {
        title: "Comment le tenir",
        text: [
          "Tiens-le avec un coin pointé vers toi. Tu vois alors 3 côtés : le haut, la face avant à gauche, et le côté droit.",
          "Ici, le jaune est en haut, le vert devant et l'orange à droite. Le blanc est en bas, et on commence par là.",
          "Sur le tien, les couleurs sont ailleurs ? Ça ne change rien : commence par le blanc, et compare les couleurs des pièces entre elles.",
        ],
      },
      quiz,
    },
  },
  skewbMoves: {
    title: "Lis les mouvements",
    steps: {
      letters: {
        title: "Quatre lettres, quatre moitiés",
        text: [
          "Chaque mouvement tourne la moitié du Skewb autour d'un coin. L'autre moitié reste dans ta main, avec le coin pointé vers toi.",
          "Regarde bien en face le coin du mouvement. La lettre seule le tourne dans le sens des aiguilles d'une montre. Avec un `'`, il tourne dans l'autre sens.",
          "Ce sont les lettres des compétitions. Ici, elles nomment des coins, et pas des côtés.",
        ],
        notes: [
          "`R` tourne autour du coin en bas à droite (right). `R'` revient en arrière.",
          "`L` tourne autour du coin en bas à gauche (left). `L'` revient en arrière.",
          "`U` tourne autour du coin en haut derrière (up). `U'` revient en arrière.",
          "`B` tourne autour du coin en bas derrière (back). On le voit à peine, et on en a rarement besoin.",
        ],
      },
      three: {
        title: "Trois fois, c'est un tour complet",
        text: [
          "Une moitié n'a que 3 positions. Après trois tours dans le même sens, tout est comme avant.",
          "Deux tours dans un sens sont donc comme un seul tour dans l'autre sens.",
        ],
        notes: [
          "Une fois.",
          "Deux fois : il manque un tour.",
          "Trois fois : résolu.",
        ],
      },
      quiz,
      whole: {
        title: "Tourne le Skewb entier",
        text: [
          "Les petites lettres `x`, `y` et `z` tournent le Skewb entier dans tes mains. Rien ne se mélange.",
          "La plus importante est `z2` : un demi-tour comme une roue. La face avant reste devant, mais la tête en bas.",
        ],
        notes: [
          "`y` le tourne sur la table : la face avant va à gauche. `y'` revient en arrière.",
          "`x` le bascule vers l'arrière : la face avant va en haut. `x'` revient en arrière.",
          "`z` le tourne comme une roue : le haut va à droite. `z'` revient en arrière.",
          "`z2`, c'est deux fois `z` : ce qui était en haut est maintenant en bas.",
        ],
      },
      practice: {
        title: "Ton premier tour",
        text: [
          "Ce Skewb est à un mouvement de la fin. Quelle moitié ne va pas ? Tourne-la.",
          "Glisse le doigt sur un côté, ou fais glisser avec la souris. Ou utilise les boutons.",
          "Tourné dans le mauvais sens ? Continue dans la même direction, et c'est bon.",
        ],
      },
    },
  },
  skewbStart: {
    title: "1. Le centre blanc et un coin",
    steps: {
      goal: {
        title: "Le but",
        text: [
          "On commence petit : le centre blanc est en bas, et un coin blanc est à côté de lui, aussi avec le blanc en bas.",
          "N'importe quel coin blanc convient. Les 3 autres arrivent dans la prochaine leçon.",
          "Sur un Skewb mélangé, c'est souvent déjà fait. Regarde donc d'abord : trouve le centre blanc, tiens-le en bas, et regarde les 4 coins autour de lui.",
        ],
      },
      fromLeft: {
        title: "En haut à gauche, blanc devant",
        text: [
          "Pas de blanc à côté du centre blanc ? Alors cherche un coin blanc en haut.",
          "Ici, il est en haut à gauche, et son autocollant blanc est devant. `U` le fait descendre, et le centre blanc reste où il est.",
        ],
        notes: [
          "`U` : le coin est maintenant en bas derrière, avec le blanc en bas.",
        ],
      },
      fromRight: {
        title: "En haut à droite, blanc à droite",
        text: [
          "Maintenant, le coin est en haut à droite, et son autocollant blanc est à droite. `U'` le fait descendre.",
          "Tu ne vois aucun coin comme ça ? Tourne le Skewb entier avec `y` et regarde de nouveau. Toujours aucun ? Fais `U`, et tu as une nouvelle chance.",
        ],
        notes: ["`U'` : le coin est en bas derrière, avec le blanc en bas."],
      },
      mixed: {
        title: "Entraînement : Skewbs au hasard",
        text: [
          "Tiens d'abord le centre blanc en bas, avec `x` ou `z`. Puis amène un coin blanc à côté de lui, avec le blanc en bas. Les autocollants gris ne comptent pas encore.",
        ],
      },
    },
  },
  skewbLayer: {
    title: "2. Le côté blanc",
    steps: {
      goal: {
        title: "Le but",
        text: [
          "Tu regardes par en dessous. Tout le côté blanc est fini, et les couleurs autour correspondent aussi.",
          "Un coin blanc est déjà bon. Il en manque donc 3, et ils entrent tous avec la même idée.",
        ],
      },
      find: {
        title: "Quel coin va là ?",
        text: [
          "Tiens un emplacement vide en bas devant, juste en dessous du coin pointé vers toi. Les coins blancs finis à côté de lui montrent les couleurs qu'il lui faut.",
          "Ici, la face avant doit être verte et le côté droit orange. Il faut donc le coin avec du blanc, du vert et de l'orange.",
          "Trouve-le : il est en haut à gauche, et son autocollant blanc est devant.",
        ],
      },
      front: {
        title: "En haut à gauche, blanc devant",
        text: [
          "Le coin est en haut à gauche, et le blanc est devant. Alors fais `R U' R'`.",
          "Les coins blancs finis s'en vont un moment, puis ils reviennent.",
        ],
        notes: [
          "`R` ouvre l'emplacement.",
          "`U'` y amène le coin.",
          "`R'` le referme. Le coin est dedans !",
        ],
      },
      right: {
        title: "En haut à droite, blanc à droite",
        text: [
          "L'image dans le miroir : le coin est en haut à droite, et le blanc est à droite. Alors fais `L' U L`.",
        ],
        notes: [
          "`L'` ouvre l'emplacement de l'autre côté.",
          "`U` y amène le coin.",
          "`L` le referme.",
        ],
      },
      away: {
        title: "Le blanc ne te regarde pas",
        text: [
          "Parfois, tu ne vois pas l'autocollant blanc, car il est à gauche ou derrière. Les mêmes mouvements aident, mais c'est l'autre moitié qui ouvre l'emplacement.",
        ],
        notes: [
          "En haut à gauche, avec le blanc à gauche : `L' U' L`.",
          "`y2` amène devant le dernier emplacement vide.",
          "En haut à droite, avec le blanc derrière : `R U R'`.",
        ],
      },
      rule: {
        title: "Une seule règle pour les quatre",
        text: [
          "Tu n'as pas besoin d'apprendre quatre choses. Pose-toi deux questions.",
          "Où est le blanc ? Devant ou derrière : ouvre avec `R` et referme avec `R'`. À droite ou à gauche : ouvre avec `L'` et referme avec `L`.",
          "Où est le coin ? En haut à gauche : `U'` au milieu. En haut à droite : `U` au milieu.",
          "Essaie ici : le blanc est à droite, et le coin est en haut à droite. C'est donc `L' U L`.",
        ],
      },
      stuck: {
        title: "Déjà en bas, mais mal placé ?",
        text: [
          "Parfois, le coin est déjà en bas, mais mal orienté ou au mauvais endroit. Tiens-le devant. Blanc devant : `R U' R'` le fait sortir. Blanc à droite : c'est `L' U L`.",
          "Ensuite, fais-le entrer comme n'importe quel coin.",
          "Blanc en haut ? Fais pareil, selon l'endroit du coin : à gauche `R U' R'`, à droite `L' U L`. Puis regarde de nouveau.",
        ],
        notes: [
          "Ce coin est à sa place finale, mais mal orienté, avec le blanc devant. `R U' R'` le fait sortir.",
          "Maintenant, il est en haut à droite, avec le blanc à droite : `L' U L`.",
        ],
      },
      practice: {
        title: "Entraînement : un coin",
        text: [
          "Il manque un coin blanc. L'emplacement vide n'est pas devant ? Tourne le Skewb entier avec `y`.",
          "Blanc devant ou derrière : `R` … `R'`. Blanc à droite ou à gauche : `L'` … `L`. Au milieu, `U'` pour un coin à gauche, et `U` pour un coin à droite.",
        ],
      },
      mixed: {
        title: "Entraînement : tout le côté blanc",
        text: [
          "Le centre blanc et un coin sont faits. Fais entrer les 3 autres, l'un après l'autre. Amène le prochain emplacement vide devant avec `y`.",
        ],
      },
    },
  },
  skewbCorners: {
    title: "3. Les coins jaunes",
    steps: {
      goal: {
        title: "Le but",
        text: [
          "Maintenant, tiens le Skewb d'une nouvelle façon : le jaune devant, et le blanc derrière. Le haut et le bas ont d'autres couleurs.",
          "Bonne nouvelle : les 4 coins jaunes sont déjà à leur place finale. Certains sont seulement mal orientés. Quand ils sont bons, tous montrent du jaune devant.",
          "Le centre jaune peut encore être ailleurs.",
        ],
      },
      look: {
        title: "Cherche deux autocollants jaunes",
        text: [
          "Les coins mal orientés sont toujours 2 coins opposés, ou les 4.",
          "Tourne le Skewb entier comme une roue avec `z`, jusqu'à voir ceci : le coin en haut à gauche a du jaune sur le dessus, et le coin en bas à droite a du jaune sur le côté droit.",
        ],
      },
      turn: {
        title: "Quatre, la roue, quatre à l'envers",
        text: [
          "Du jaune sur le dessus en haut à gauche, et sur le côté droit en bas à droite ? Alors fais `L R' L' R`, `z2`, `R' L R L'`.",
          FOUR_TURN_FOUR,
        ],
        notes: [
          "`L R' L' R` : maintenant, beaucoup de choses ont l'air fausses. C'est normal.",
          "`z2` : un demi-tour comme une roue. Le jaune reste devant.",
          "`R' L R L'` : les mêmes quatre mouvements à l'envers. Les deux coins sont bons !",
        ],
      },
      twice: {
        title: "Les quatre sont mal orientés ?",
        text: [
          "Alors fais-le deux fois. Chaque fois, 2 coins sont résolus.",
          "Entre les deux, tourne le Skewb comme une roue, jusqu'à revoir du jaune sur le dessus et à droite.",
        ],
        notes: [
          "`L R' L' R` : les quatre premiers.",
          "`z2` : comme une roue.",
          "`R' L R L'` : 2 coins sont bons.",
          "`z` amène les 2 autres en haut à gauche et en bas à droite.",
          "`L R' L' R` : encore une fois la même chose.",
          "`z2` : comme une roue.",
          "`R' L R L'` : tous les coins jaunes sont bons.",
        ],
      },
      practice: {
        title: "Entraînement",
        text: [
          "Tourne d'abord le Skewb comme une roue avec `z` : du jaune sur le dessus en haut à gauche, et sur le côté droit en bas à droite.",
          "Puis `L R' L' R`, `z2`, `R' L R L'`. Fais le tout sans t'arrêter.",
        ],
      },
      mixed: {
        title: "Entraînement : après le côté blanc",
        text: [
          "Le côté blanc est fini, et le blanc est en bas. Amène le jaune devant avec `x'`, puis résous les coins jaunes.",
        ],
      },
    },
  },
  skewbTop: {
    title: "4. Le centre jaune",
    steps: {
      goal: {
        title: "Le but",
        text: [
          "Tous les coins sont bons. Il ne reste que des centres, les grands carrés.",
          "D'abord le jaune : il va entre les coins jaunes. Souvent, il y est déjà, et tu sautes cette leçon.",
        ],
      },
      move: {
        title: "Le jaune, du haut vers l'avant",
        text: [
          "Tiens les coins jaunes devant. Tourne le Skewb comme une roue, jusqu'à ce que le centre jaune soit en haut.",
          "Puis fais `L R L' R'`, `z2`, `R L R' L'`. Encore une fois : quatre mouvements, une roue, et les quatre mouvements à l'envers. Seuls les premiers changent un peu.",
        ],
        notes: [
          "`L R L' R'` : gauche, droite, gauche retour, droite retour.",
          "`z2` : un demi-tour comme une roue.",
          "`R L R' L'` : droite, gauche, droite retour, gauche retour. Le centre jaune est devant !",
        ],
      },
      practice: {
        title: "Entraînement",
        text: [
          "Les coins jaunes sont devant. Amène le centre jaune en haut avec `z`. Puis `L R L' R'`, `z2`, `R L R' L'`.",
        ],
      },
      mixed: {
        title: "Entraînement : depuis un autre côté",
        text: [
          "Ici, le blanc peut être en bas, comme après les premières leçons. Amène les coins jaunes devant avec `x'`, et le centre jaune en haut avec `z`.",
        ],
      },
    },
  },
  skewbSides: {
    title: "5. Les derniers centres",
    steps: {
      goal: {
        title: "Le but",
        text: [
          "Le blanc et le jaune sont finis. Parmi les 4 derniers centres, un seul est bon, ou aucun, ou tous.",
          "Les mouvements sont les mêmes que dans la dernière leçon. Ils ne déplacent que 3 centres : celui du haut va devant, celui de devant va en bas, et celui du bas va en haut.",
        ],
      },
      look: {
        title: "Comment le tenir",
        text: [
          "Tiens le jaune à droite et le blanc à gauche. L'inverse marche aussi.",
          "Maintenant, fais rouler le Skewb avec `x`, jusqu'à ce que le centre qui est bon soit derrière.",
          "Puis regarde le centre du haut : a-t-il la couleur des coins de devant ?",
        ],
      },
      once: {
        title: "Celui du haut va devant",
        text: [
          "Le centre du haut a la couleur des coins de devant. Alors fais les mouvements que tu connais : `L R L' R'`, `z2`, `R L R' L'`.",
        ],
        notes: [
          "`L R L' R'` : les quatre premiers.",
          "`z2` : comme une roue.",
          "`R L R' L'` : les quatre mouvements à l'envers. Résolu !",
        ],
      },
      holding: {
        title: "Celui du haut va en bas",
        text: [
          "Le centre du haut ne va pas devant ? Alors il va en bas. Retourne d'abord le Skewb avec `z2`, et regarde de nouveau : maintenant, celui du haut va devant.",
        ],
        notes: [
          "`z2` : maintenant, le centre du haut va devant.",
          "`L R L' R'` : les quatre premiers.",
          "`z2` : comme une roue.",
          "`R L R' L'` : résolu !",
        ],
      },
      none: {
        title: "Aucun n'est bon ?",
        text: [
          "Alors fais les mouvements une fois, avec n'importe lequel des 4 centres en haut. Ensuite, un centre est bon, et tu continues comme avant.",
        ],
        notes: [
          "`L R L' R'` : aucun centre n'était bon, alors commence simplement.",
          "`z2` : comme une roue.",
          "`R L R' L'` : maintenant, un centre est bon. Ici, il est devant.",
          "`x2` l'amène derrière.",
          "`L R L' R'` : celui du haut va devant, alors recommence.",
          "`z2` : comme une roue.",
          "`R L R' L'` : résolu !",
        ],
      },
      practice: {
        title: "Entraînement",
        text: [
          "Le blanc et le jaune sont à gauche et à droite. Fais rouler le Skewb avec `x`, jusqu'à ce que le bon centre soit derrière. Celui du haut va devant ? Sinon, `z2`.",
          "Puis `L R L' R'`, `z2`, `R L R' L'`.",
        ],
      },
      mixed: {
        title: "Entraînement : depuis le début de cette étape",
        text: [
          "Ici, le blanc peut être en bas. Amène-le à gauche avec `z`. Puis trouve le centre qui est bon, ou fais les mouvements une fois s'il n'y en a aucun.",
        ],
      },
    },
  },
  skewbSolve: {
    title: "Ta première résolution complète",
    steps: {
      full: {
        title: "Résous un Skewb entier",
        text: [
          "Le centre blanc et un coin, le côté blanc, les coins jaunes, le centre jaune, les derniers centres. Tu sais tout faire !",
          "Prends ton temps. La liste montre où tu en es.",
        ],
      },
    },
  },
  skewbTwist: {
    title: "Tous les coins jaunes en quatre mouvements",
    steps: {
      idea: {
        title: "Laisse le blanc en bas",
        text: [
          "Le côté blanc est fini, comme avant. Mais maintenant, tu ne retournes plus le Skewb : le blanc reste en bas, et le jaune est en haut.",
          "Pour les coins jaunes, quatre mouvements suffisent : `R U' R' B`. Tu les fais une ou deux fois, et tous sont bons.",
          "Regarde d'abord les coins du haut. Ici, aucun n'a son jaune en haut : les quatre sont donc mal orientés.",
        ],
      },
      four: {
        title: "Les quatre sont mal orientés : une fois",
        text: [
          "Aucun autocollant jaune des coins n'est en haut. Alors un côté en a deux. Tiens ce côté à gauche.",
          "Tu vois maintenant un autocollant jaune devant, et aucun à droite. Fais `R U' R' B`.",
          "Tu connais le début : `R U' R'` fait aussi entrer un coin blanc. Il n'y a que `B` en plus.",
        ],
        notes: [
          "`R U' R'` : comme pour un coin blanc.",
          "`B` tourne la moitié en bas derrière. Tous les coins sont bons !",
          "Le blanc est maintenant derrière, et `x` le remet en bas.",
        ],
      },
      two: {
        title: "Deux sont mal orientés : deux fois",
        text: [
          "Deux coins ont du jaune en haut. Ils sont déjà bons, et les deux autres sont mal orientés.",
          "Tiens-le pour que les deux autocollants jaunes de ceux-là soient tournés vers toi : un devant à gauche, et un sur le côté droit vers l'arrière. Puis fais deux fois la même chose.",
        ],
        notes: [
          "`R U' R' B` : la première fois.",
          "`x` remet le blanc en bas. Maintenant, les quatre sont mal orientés, et deux autocollants jaunes sont déjà à gauche.",
          "`R U' R' B` : la deuxième fois. Tous les coins sont bons !",
          "`x` remet le blanc en bas.",
        ],
      },
      holding: {
        title: "D'abord, tiens-le comme il faut",
        text: [
          "Encore aucun jaune en haut : les quatre sont donc mal orientés. Mais devant, il n'y a pas de jaune du tout.",
          "Tourne le Skewb entier avec `y` ou `y'`, jusqu'à avoir à gauche le côté avec deux autocollants jaunes. Ici, il est derrière.",
        ],
        notes: [
          "`y'` amène à gauche le côté de derrière.",
          "Maintenant, c'est comme avant : `R U' R' B`.",
          "`x` remet le blanc en bas.",
        ],
      },
      practice: {
        title: "Entraînement : une ou deux fois ?",
        text: [
          "Aucun jaune en haut : tiens à gauche le côté avec deux autocollants jaunes, et fais une fois `R U' R' B` suivi de `x`.",
          "Deux coins avec du jaune en haut : tiens-le pour que les deux autres autocollants jaunes soient tournés vers toi, et fais `R U' R' B` suivi de `x`, deux fois.",
        ],
      },
      mixed: {
        title: "Entraînement : après le côté blanc",
        text: [
          "Le côté blanc est fini. Regarde les coins du haut, tiens le Skewb pour tes quatre mouvements, et oriente-les tous.",
        ],
      },
    },
  },
  skewbRow: {
    title: "Trois centres en ligne",
    steps: {
      idea: {
        title: "Cinq centres d'un coup",
        text: [
          "Tous les coins sont bons. Cinq centres peuvent encore être mal placés : le jaune et les 4 des côtés. Les cubeurs les appellent L5C, les cinq derniers centres (last 5 centres).",
          "Jusqu'ici, le centre jaune passait en premier. C'était un algorithme de trop. Regarde donc les cinq en même temps.",
          "Compare chaque centre avec les coins autour de lui. Ici, le côté droit et le côté gauche sont bons. Les trois mal placés sont en ligne : devant, en haut, derrière.",
        ],
      },
      overTop: {
        title: "La ligne passe par le haut",
        text: [
          "Tu connais les mouvements : `L R L' R'`, `z2`, `R L R' L'`. Ils finissent trois centres mal placés dès qu'ils sont en ligne. Seule la façon de le tenir est nouvelle.",
          "Tiens devant celui du milieu de la ligne, et en haut le centre qui doit aller devant. Ici, celui du milieu est en haut, et `x'` l'amène donc devant.",
        ],
        notes: [
          "`x'` : la ligne va maintenant du haut vers le bas en passant par l'avant. Le centre jaune est en haut, et il va devant.",
          "`L R L' R'` : les quatre premiers.",
          "`z2` : comme une roue.",
          "`R L R' L'` : tous sont bons. Résolu !",
        ],
      },
      aroundRight: {
        title: "La ligne fait le tour des côtés",
        text: [
          "Maintenant, le centre jaune est bon, et les trois mal placés sont à gauche, devant et à droite. Celui du milieu est déjà devant.",
          "Lequel va devant : celui de gauche ou celui de droite ? Ici, c'est celui de gauche. Amène-le donc en haut avec `z`.",
        ],
        notes: [
          "`z` : comme une roue, vers la droite. Le centre du haut va devant.",
          "`L R L' R'` : les quatre premiers.",
          "`z2` : comme une roue.",
          "`R L R' L'` : résolu !",
        ],
      },
      aroundLeft: {
        title: "Pareil, de l'autre côté",
        text: [
          "La même ligne, mais maintenant c'est le centre de droite qui va devant. Ça se voit tout de suite : il a la couleur des coins de devant.",
          "Amène donc celui de droite en haut avec `z'`, et fais les mêmes mouvements.",
        ],
        notes: [
          "`z'` : comme une roue, vers la gauche. Le centre du haut va devant.",
          "`L R L' R'` : les quatre premiers.",
          "`z2` : comme une roue.",
          "`R L R' L'` : résolu !",
        ],
      },
      practice: {
        title: "Entraînement : trois en ligne",
        text: [
          "Trouve les trois centres mal placés. Tiens devant celui du milieu, et en haut celui qui doit aller devant.",
          "Puis `L R L' R'`, `z2`, `R L R' L'`.",
        ],
      },
    },
  },
  skewbFive: {
    title: "Les cinq derniers centres",
    steps: {
      one: {
        title: "Un seul côté est bon",
        text: [
          "Ici, un seul des cinq est bon : le centre vert, devant. Les quatre autres sont mal placés.",
          "Ils échangent seulement leurs places deux par deux : celui du haut avec celui de gauche, et celui de droite avec celui de derrière. Un nouvel algorithme fait les deux d'un coup.",
        ],
      },
      swapFront: {
        title: "Le bon devant, le jaune à gauche",
        text: [
          "Tiens devant le centre qui est bon. Le centre jaune est à gauche ? Alors fais `R U L U' L' U' R' U`.",
          "Il est facile à retenir : trois mouvements, `U'`, les mêmes trois mouvements à l'envers, puis `U`.",
        ],
        notes: [
          "`R U L` : droite, haut, gauche.",
          "`U'` : haut retour.",
          "`L' U' R'` : les trois mouvements à l'envers.",
          "`U` : encore une fois le haut. Résolu !",
        ],
      },
      swapRight: {
        title: "Le bon à droite, le jaune derrière",
        text: [
          "Le centre jaune est de l'autre côté du bon ? Alors tiens le bon à droite, pour avoir le jaune derrière.",
          "Commence maintenant par le chemin du retour : `L' U' R'`, `U`, `R U L`, `U'`.",
        ],
        notes: [
          "`L' U' R'` : avant, c'était le retour.",
          "`U` : le haut.",
          "`R U L` : et ça, c'était l'aller.",
          "`U'` : haut retour. Résolu !",
        ],
      },
      others: {
        title: "Tout le reste : deux algorithmes",
        text: [
          "Ici, les trois centres mal placés ne sont pas en ligne. Ils touchent tous le coin qui est pointé vers toi.",
          "Alors fais une fois les mouvements que tu connais : `L R L' R'`, `z2`, `R L R' L'`. Tiens-le pour que le centre du haut soit celui qui va devant. Ensuite, un centre de plus est bon, et tu regardes de nouveau.",
          "Ça aide aussi quand aucun centre des côtés n'est bon.",
        ],
        notes: [
          "Le centre de droite va devant : `z'` l'amène donc en haut.",
          "`L R L' R'` : les quatre premiers.",
          "`z2` : comme une roue.",
          "`R L R' L'` : l'avant est bon maintenant. Regarde de nouveau : les trois mal placés sont en ligne, avec celui du milieu à droite.",
          "`y` amène devant celui du milieu. Celui du haut va là.",
          "`L R L' R'` : les quatre premiers.",
          "`z2` : comme une roue.",
          "`R L R' L'` : résolu !",
        ],
      },
      decide: {
        title: "Comment décider",
        text: [
          "Compte les centres mal placés. Trois en ligne : celui du milieu devant, et en haut celui qui doit aller devant.",
          "Quatre, et le jaune est juste à côté du seul bon : `R U L U' L' U' R' U` ou `L' U' R' U R U L U'`.",
          "Quatre, et le jaune est à l'opposé du seul bon : tiens le bon devant, fais `R U L U' L' U' R' U`, et regarde de nouveau.",
          "Tout le reste : amène un centre à sa place finale, et regarde de nouveau.",
          "Essaie ici. L'avant est bon, et le jaune est sur le côté droit. Mets donc l'avant à droite avec `y'` : le jaune est alors derrière.",
        ],
      },
      practice: {
        title: "Entraînement : un seul algorithme",
        text: [
          "Chacun de ces cas demande un seul algorithme. Trois mal placés ou quatre mal placés ? Puis trouve comment le tenir.",
          "Tu en as oublié un ? « Montre-moi » n'est pas une honte.",
        ],
      },
      mixed: {
        title: "Entraînement : centres au hasard",
        text: [
          "Tous les coins sont bons. Finis les cinq centres avec un ou deux algorithmes. L'entraîneur d'algorithmes a ces cas, avec un chronomètre.",
        ],
      },
    },
  },
  skewbSolveFaster: {
    title: "Ta résolution du Skewb, plus vite",
    steps: {
      start: {
        title: "Prévois le côté blanc avant de tourner",
        text: [
          "Tu peux regarder le Skewb avant de commencer : en compétition, pendant 15 secondes. Cherche des coins blancs qui vont déjà bien à côté du centre blanc.",
          "Prévois le premier coin, et si tu peux, aussi le deuxième. Pendant que tes mains en font entrer un, tes yeux cherchent le suivant.",
        ],
        notes: [
          "Le premier coin : celui-là était prévu.",
          "`y`, et le suivant entre sans pause.",
          "`y`, et le dernier. Regarde maintenant les coins jaunes.",
        ],
      },
      full: {
        title: "Résous le Skewb entier",
        text: [
          "Le côté blanc, quatre mouvements pour les coins jaunes, une ou deux fois, puis les cinq centres.",
          "Tes mouvements et ta plus longue pause sont affichés en dessous. Environ 35 mouvements, c'est très bien.",
        ],
      },
    },
  },
};

export const ownSkewb = {
  howToHold: {
    F: "Tiens-le comme un cube, avec une face devant toi. N'importe quelle face peut être l'avant, mais retiens-la, et retiens ce qui est en haut.",
    R: "Tourne tout le Skewb vers la gauche, pour avoir sa face droite devant toi. Le haut reste en haut.",
    B: "Tourne-le encore vers la gauche. Le haut reste en haut.",
    L: "Tourne-le encore vers la gauche. Le haut reste en haut.",
    U: "Reviens à l'avant. Puis bascule le haut vers toi.",
    D: "Reviens à l'avant. Puis bascule le bas vers toi.",
  },
  confirmClear: "Effacer toutes les couleurs de ce Skewb ?",
  solveNow: "Compare avec ton Skewb, puis lance la résolution.",
  problems: {
    tooMany: (colour, count, needed) =>
      `${colour} : cette couleur est là ${count} fois, mais il en faut ${needed}. Compare encore chaque face avec ton Skewb.`,
    noSuchPiece:
      "Les autocollants marqués ont des couleurs qui ne sont jamais ensemble comme ça sur un coin. Compare-les encore avec ton Skewb. Si toute une face est tournée, touche « Tourner cette face ».",
    twice:
      "Deux des pièces marquées ont les mêmes couleurs, mais chaque pièce n'existe qu'une fois. Compare-les encore avec ton Skewb.",
    otherColours:
      "Sur ton Skewb, d'autres couleurs sont opposées que sur le modèle habituel. L'application ne connaît encore que celui-là : le jaune opposé au blanc, le vert au bleu, l'orange au rouge. Si le tien est comme ça, compare encore chaque face.",
    twistedCorner:
      "Toutes les pièces sont là, mais un des coins marqués est mal orienté, et aucun mouvement ne peut faire ça. Compare-les encore avec ton Skewb. S'ils sont justes, quelqu'un a pivoté un coin à la main. Pivote n'importe lequel des coins marqués, et corrige ses couleurs ici. Si ça ne va toujours pas, pivote-le encore une fois dans le même sens.",
    swappedPieces:
      "Toutes les pièces sont là, mais certaines ont échangé leurs places, et aucun mouvement ne peut faire ça. Compare encore chaque face avec ton Skewb. Si tout est juste, quelqu'un l'a démonté et remonté autrement.",
  },
  finished:
    "Ce Skewb est résolu. Pour en résoudre un autre, change les couleurs.",
  check: {
    holdMiniAtStart:
      "Tiens ton Skewb avec la face que tu as choisie devant, comme au début. L'étiquette montre où est l'avant.",
    holdMini: "Tiens ton Skewb de la même façon que celui-ci.",
    look: "Compare toutes les faces que tu vois. Le bouton à côté du Skewb montre les autres.",
    lostTitle: "Alors on repart de ton Skewb",
    lostWithoutCentres:
      "Ce n'est pas grave. Entre encore toutes les couleurs, et l'application trouve le chemin à partir de là.",
  },
};
