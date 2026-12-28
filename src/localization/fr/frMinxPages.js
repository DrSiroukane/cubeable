// The French words about a Megaminx outside of its lessons: the keys, the timer, the cheat
// sheets and the sessions for a class. They belong to fr.js, frSheet.js and frCoach.js.
export const minxKeys = {
  U: "Le haut",
  R: "Face de droite",
  F: "Face avant",
  L: "Face de gauche",
  DR: "Face en bas à droite",
  DL: "Face en bas à gauche",
  BR: "Face de derrière à droite",
  BL: "Face de derrière à gauche",
  DBR: "Face en bas derrière à droite",
  DBL: "Face en bas derrière à gauche",
  B: "Face en bas derrière",
  D: "Le dessous",
  x: "Megaminx entier, comme R",
  y: "Megaminx entier, comme U",
  z: "Megaminx entier, comme F",
};

export const minxTimer = {
  howToHold:
    "Tiens ton Megaminx avec le blanc en haut et le vert foncé devant. R++ tourne tout sauf la face de gauche, deux fois, en s'éloignant de toi. D++ tourne tout sauf le haut, deux fois, vers la droite. Avec --, c'est dans l'autre sens.",
  picture:
    "Le Megaminx mélangé, déplié : à gauche le haut avec les faces autour, à droite le bas avec les autres",
  replay:
    "Pour suivre avec ton propre Megaminx, fais-lui d'abord le même mélange, avec le blanc en haut et le vert foncé devant.",
  useScramble:
    "Écris ou colle le mélange d'un Megaminx, par exemple R++ D-- et ainsi de suite. Tiens-le avec le blanc en haut et le vert foncé devant.",
  wrongMove: (part) =>
    `« ${part} » n'est pas un mouvement d'un mélange de Megaminx. Il n'y a que R++, R--, D++, D--, U et U'.`,
};

export const minxHint = {
  count: (count) =>
    `Commence par l'étoile blanche. L'application la fait en ${count} ${count > 1 ? "mouvements" : "mouvement"}. Trouves-tu ton propre chemin ?`,
  done: "L'étoile blanche est déjà là ! Continue donc avec les coins blancs.",
  edges: () =>
    "Ces 5 arêtes font partie de l'étoile. L'autre couleur de chacune dit sur quelle face elle va.",
  first: (moves) =>
    `Tiens-le comme pour le mélange. Les petites lettres tournent le Megaminx entier, jusqu'à ce que le blanc soit en bas. La première arête est à sa place après \`${moves}\`.`,
  turns: (moves) =>
    `Et voici toute l'étoile, de nouveau depuis le début : \`${moves}\`. Continue ensuite avec les coins blancs.`,
};

export const minxAdvice = {
  inPairs:
    "Maintenant, c'est le nombre de mouvements qui compte. Insérer un coin et son arête ensemble en économise environ 100. Puis viennent les algorithmes du dernier étage.",
  nextPair:
    "Tu connais les mouvements. Cherche maintenant la paire suivante pendant que tes mains tournent encore. C'est chercher qui prend le plus de temps, et pas tourner.",
};

export const minxSheet = {
  picture: "Le Megaminx avant les mouvements",
  letters: {
    U: "haut",
    F: "devant",
    R: "droite",
    L: "gauche",
    DR: "en bas à droite",
    DL: "en bas à gauche",
  },
  moves: {
    side: "`R` une fois, dans le sens des aiguilles d'une montre, vu en face",
    back: "`R'` dans l'autre sens",
    twice:
      "`R2` deux fois, `R2'` deux fois en arrière. Cinq font un tour complet",
  },
};

export const minxSheetPages = {
  minxLower: "La face blanche et les arêtes au-dessus",
  minxUpwards: "Jusqu'au dernier étage",
  minxTop: "Le dernier étage",
  minxFastLayers: "Les paires, et l'étoile grise",
};

export const minxSheetLists = {
  minxFast: [
    "L'étoile grise est là, et tout ce qui est sous le haut est fini. D'abord, un algorithme rend tout le haut gris. Puis les coins échangent leurs places, et enfin les arêtes.",
    "Les images montrent le haut vu de dessus, avec l'avant en bas. Les petites barres sont les autocollants des côtés. Les autocollants sombres ne comptent pas encore.",
    "Tourne seulement le haut jusqu'à ce qu'il ressemble à l'image. Tes couleurs peuvent être différentes. Pour les dernières arêtes, tourne d'abord le haut jusqu'à ce que les coins soient bien placés.",
  ],
};

export const minxSheetLegends = {
  minxLower: [
    "Tiens le Megaminx avec le blanc en bas et le gris en haut, jusqu'à la fin. « Tourner le Megaminx entier » veut dire : le blanc reste en bas, et une autre face vient devant.",
    "Les images le montrent avant les mouvements. Les autocollants sombres ne comptent pas encore. Sur le tien, les couleurs sont ailleurs ? Commence quand même par le blanc, et compare avec les centres.",
  ],
  minxUpwards: [
    "À partir d'ici, tout est comme sur un cube, mais plus souvent. Le blanc reste en bas, et les autocollants sombres ne comptent pas encore.",
  ],
  minxTop: [
    "Les images montrent le haut vu de dessus, avec l'avant en bas. Les petites barres sont les autocollants des côtés. Les autocollants sombres ne comptent pas encore.",
  ],
  minxFastLayers: [
    "Le coin et l'arête entrent ensemble, comme une paire. Tu dois déjà savoir résoudre un Megaminx.",
    "Le blanc reste en bas, et les autocollants sombres ne comptent pas encore. L'étoile blanche vient d'abord, comme toujours.",
  ],
};

export const minxSheetStages = {
  minxStar: {
    cases: {
      turn: "L'autre couleur est sur sa propre face :",
      flipped: "Le blanc est sur la face de l'autre couleur :",
    },
    points: [
      "Amène chaque arête blanche sur la face de son autre couleur, et tourne cette face jusqu'à ce que les deux blancs se touchent.",
      "Les faces du haut sont encore libres. Tourne-les comme tu veux.",
    ],
  },
  minxCorners: {
    cases: {
      right: "Blanc à droite :",
      left: "Blanc à gauche :",
      front: "Blanc devant :",
    },
    points: [
      "L'emplacement est juste sous la face avant. Amène au-dessus le coin avec du blanc et les deux couleurs voisines.",
      "Dans un mauvais emplacement ? `DR F DR'` le fait sortir.",
    ],
  },
  minxEdges: {
    cases: {
      left: "Elle va avec la face de gauche :",
      right: "Elle va avec la face de droite :",
    },
    points: [
      "Amène l'arête juste au-dessus de la face qui a sa couleur.",
      "Dans un mauvais emplacement ? Les mêmes mouvements la font sortir.",
    ],
  },
  minxSides: {
    cases: {
      right: "Coin, couleur de l'avant devant :",
      front: "Coin, couleur de l'avant à droite :",
      edgeFront: "Arête, couleur de l'avant devant :",
      edgeTop: "Arête, couleur de l'avant en haut :",
    },
    points: [
      "Face après face : d'abord l'arête de gauche (seule la face avant tourne), puis le coin d'en bas, puis l'arête de droite.",
      "`F'` monte l'emplacement à droite, et `F` à la fin remet tout en place.",
      "Pour le dernier cas, tourne le haut jusqu'à ce que l'arête soit au-dessus de la face de droite.",
    ],
  },
  minxUpper: {
    cases: {
      right: "Couleur du bas à droite :",
      front: "Couleur du bas devant :",
      top: "Couleur du bas en haut :",
    },
    points: [
      "L'emplacement est devant à droite. Tourne le haut jusqu'à ce que son coin soit au-dessus.",
      "Dans un mauvais emplacement ? `R U R'` le fait sortir.",
    ],
  },
  minxRing: {
    cases: {
      front: "Elle va avec l'avant, et part à droite :",
      top: "Elle va avec la face de droite, et part devant :",
    },
    points: [
      "Cherche en haut une arête sans gris. Tourne le haut jusqu'à ce que sa couleur de côté soit au-dessus de son centre.",
      "Seulement des arêtes avec du gris en haut ? Fais une fois les mouvements pour une mal placée, et elle sort.",
    ],
  },
  minxTopStar: {
    cases: {
      apart: "Une bonne entre les deux mauvaises :",
      beside: "Les deux mauvaises côte à côte :",
    },
    points: [
      "Regarde seulement les 5 arêtes. Quatre sont mauvaises ? Fais l'un des deux, et regarde de nouveau.",
    ],
  },
  minxTopEdges: {
    cases: { two: "Devant et à gauche sont en place" },
    points: [
      "Tourne le haut jusqu'à ce que le plus d'arêtes possible aillent avec les faces. Tiens-en deux bonnes côte à côte, devant et à gauche.",
      "Il n'y en a pas deux comme ça ? Fais les mouvements depuis n'importe quelle face, et regarde de nouveau.",
    ],
  },
  minxTopCorners: {
    cases: { two: "Derrière et à droite sont à leur place" },
    points: [
      "Un coin est à sa place s'il a les couleurs des trois faces autour de lui, même s'il est mal orienté.",
      "Tiens-en deux comme ça, côte à côte, derrière et à droite. Il n'y en a pas deux ? Fais les mouvements depuis n'importe quelle face, et regarde de nouveau.",
    ],
  },
  minxTwist: {
    cases: {
      right: "Le gris est à droite :",
      front: "Le gris est devant :",
    },
    points: [
      "Travaille toujours devant à droite, jusqu'à ce que le gris soit en haut. Tourne ensuite seulement le haut (`U`) vers le prochain coin mal orienté.",
      "En bas, ça a l'air mélangé entre-temps. Après le dernier coin, tout est de nouveau bon.",
    ],
  },
  minxPairs: {
    cases: {
      right: "Face blanche, paire venant de gauche :",
      left: "Face blanche, paire venant de droite :",
      sideRight: "Cinq faces, vers la droite :",
      sideFront: "Cinq faces, vers l'avant :",
      upperRight: "Rangée du haut, vers la droite :",
      upperFront: "Rangée du haut, vers l'avant :",
    },
    points: [
      "Amène d'abord le coin et son arête côte à côte, avec les couleurs qui vont ensemble. Ouvre pour cela une face, et referme-la.",
      "Sur les cinq faces, l'arête de gauche entre d'abord seule. Puis la face avant tourne, et revient à la fin.",
    ],
  },
};

export const minxSessions = {
  minxMeet: {
    title: "Découvrir le Megaminx",
    goal: "Tout le monde sait lire un mouvement, et a une étoile blanche.",
    rounds: [
      {
        title: "Les pièces",
        task: "Tiens le blanc en bas et le gris en haut. Compte les coins d'une face. Trouve ensuite une arête et un coin, et dis à quels centres ils vont.",
        checks: [
          "Ils distinguent les pièces : une arête a deux autocollants, un coin en a trois.",
          "Demande : un centre peut-il aller sur une autre face ? Non. Il montre toujours la couleur de sa face.",
        ],
        help: "Sur certains, les couleurs sont ailleurs. Ce n'est pas grave. Tout le monde commence par le blanc, et compare avec ses propres centres.",
      },
      {
        title: "L'étoile blanche",
        task: "Mélange ton Megaminx, et fais l'étoile blanche. Amène d'abord chaque arête blanche sur la face de son autre couleur, et ensuite en bas.",
        checks: [
          "L'autre couleur de chaque arête est bien placée aussi, et pas seulement le blanc.",
          "Ils disent `DR` et `DL` pour les deux faces d'en bas, et tournent la bonne.",
        ],
        help: "Demande : quelle autre couleur a cette arête ? Où est ce centre ? Avec ces deux questions, la plupart trouvent le chemin tout seuls.",
      },
    ],
  },
  minxLower: {
    title: "La face blanche et les arêtes au-dessus",
    goal: "Tout le monde a le bas du Megaminx, jusqu'aux premières arêtes.",
    rounds: [
      {
        title: "Les coins blancs",
        task: "Amène un coin au-dessus de son emplacement, juste sous la face avant. Blanc à droite : `DR F DR'`. Blanc à gauche : `DL' F' DL`. Blanc devant : `DR F2 DR' F' DR F DR'`.",
        checks: [
          "Ils choisissent le coin avec ses trois couleurs, et pas seulement avec le blanc.",
          "Ils tournent le Megaminx entier vers l'emplacement suivant, et le blanc reste en bas.",
        ],
        help: "Dis-le avec des mots : ouvre, amène, referme. Celui qui sait résoudre un cube connaît déjà ces mouvements : c'est `R U R'`, un étage plus bas.",
      },
      {
        title: "Les arêtes du bas",
        task: "Maintenant les 5 arêtes entre les faces d'en bas. L'arête va avec la face de droite : `F' DL' F DL F DR F' DR'`. Avec celle de gauche : `F DR F' DR' F' DL' F DL`.",
        checks: [
          "Avant de commencer, l'arête touche la face dont elle a la couleur.",
          "Le premier mouvement s'éloigne de l'emplacement.",
        ],
        help: "L'un lit les mouvements à voix haute, et l'autre tourne. Après deux arêtes, ils échangent. Un coin déjà fini sort et revient, donc personne ne s'arrête au milieu.",
      },
    ],
  },
  minxSides: {
    title: "Les cinq faces",
    goal: "Tout le monde a fini la moitié du bas des cinq faces du haut.",
    rounds: [
      {
        title: "Arête et coin",
        task: "Prends la face avant. Amène d'abord l'arête de gauche à sa place, seulement avec la face avant. Puis le coin d'en bas : `F' R U R' F` si la couleur de l'avant est devant, ou `F2' U' F2` si elle est à droite.",
        checks: [
          "Ils ramènent la face avant à la fin.",
          "Ils savent quelle face est libre, et n'utilisent que des faces libres pour amener des pièces.",
        ],
        help: "Laisse-les faire d'abord `F'` et s'arrêter. Maintenant, ça ressemble à un cube avec un emplacement vide, et ils savent quoi faire.",
      },
      {
        title: "Les cinq faces",
        task: "Maintenant l'arête de droite, puis fais le tour, face après face : arête, coin, arête. Chacun va aussi loin qu'il peut.",
        checks: [
          "Ils font le tour dans un seul sens, et finissent une face avant la suivante.",
          "Ils trouvent tout seuls laquelle des deux façons il faut pour une arête.",
        ],
        help: "C'est la partie la plus longue. Fais-leur compter à voix haute les faces finies. Un Megaminx avec trois faces finies, c'est une belle fin pour aujourd'hui.",
      },
    ],
  },
  minxUpper: {
    title: "Jusqu'au dernier étage",
    goal: "Sur chaque Megaminx, il ne reste que le haut.",
    rounds: [
      {
        title: "Les coins du haut",
        task: "Tourne le haut jusqu'à ce qu'un coin soit au-dessus de son emplacement, devant à droite. La couleur du bas est à droite : `R U R'`. Devant : `F' U' F`. En haut : `R U2 R' U' R U R'`.",
        checks: [
          "Ils cherchent la couleur du bas, et pas celle de l'avant.",
          "Seul le haut tourne pour amener un coin. Rien d'autre n'est libre.",
        ],
        help: "Celui qui confond les cas peut toujours faire `R U R'` et regarder de nouveau. Ça coûte des mouvements, mais ça ne casse rien.",
      },
      {
        title: "Les arêtes du haut",
        task: "Maintenant les 5 arêtes au-dessus, comme à l'étage du milieu d'un cube : `U R U' R' U' F' U F` vers la droite, et `U' F' U F U R U' R'` vers l'avant.",
        checks: [
          "Ils cherchent une arête sans gris.",
          "Ils tiennent la face qui a sa couleur devant, ou à droite, avant de commencer.",
        ],
        help: "Seulement des arêtes grises en haut ? Alors l'une d'elles est dans un mauvais emplacement. Fais une fois les mouvements pour cet emplacement, et elle sort.",
      },
    ],
  },
  minxLast: {
    title: "La face grise",
    goal: "Tout le monde a résolu un Megaminx avec ton aide.",
    rounds: [
      {
        title: "Les arêtes grises",
        task: "Fais l'étoile grise avec `F R U R' U' F'` ou `F U R U' R' F'`. Place ensuite les arêtes avec `R U R' U R U2' R'`.",
        checks: [
          "Ils comptent d'abord les arêtes, et ne regardent pas les coins.",
          "Ils tournent le haut et comptent celles qui sont en place, avant de faire les mouvements.",
        ],
        help: "Perdu le compte ? Fais les mouvements depuis n'importe quelle face, et regarde de nouveau. Après deux ou trois fois, ça marche toujours.",
      },
      {
        title: "Les coins gris",
        task: "Amène les coins à leur place avec `U' R' U L U' R U L'`. Oriente-les ensuite avec `R' DR' R DR`, toujours devant à droite, et tourne seulement le haut entre deux.",
        checks: [
          "Avant d'orienter, les cinq coins sont à leur place.",
          "Ils finissent les quatre mouvements, et ne tournent pas le Megaminx entier entre deux coins.",
        ],
        help: "À la fin, tout le monde tient le Megaminx sans bouger, et seuls les quatre mouvements et le haut tournent. Reste à côté d'eux. Une erreur ici est triste, après un si long chemin.",
      },
    ],
  },
  minxWhole: {
    title: "Un Megaminx entier, tout seul",
    goal: "Tout le monde a résolu un Megaminx entier, avec ou sans l'aide-mémoire.",
    rounds: [
      {
        title: "Du mélange à la fin",
        task: "Mélange bien ton Megaminx, et résous-le. Regarde ton aide-mémoire quand tu ne sais plus continuer.",
        checks: [
          "Ils savent quelle partie vient ensuite.",
          "Demande quels mouvements ils connaissent déjà sans l'aide-mémoire, et réjouis-toi avec eux.",
        ],
        help: "C'est long, alors faites une petite pause après les cinq faces. Ne leur prends pas le Megaminx des mains. Laisse-les trouver la partie sur l'aide-mémoire.",
      },
    ],
  },
  minxFastPairs: {
    title: "Deux pièces à la fois",
    goal: "Tout le monde insère un coin et son arête ensemble.",
    rounds: [
      {
        title: "Les paires de la face blanche",
        task: "Mettez-vous à deux, avec un Megaminx résolu. L'un fait `DR F DR'` ou `DL' F' DL`, et tourne un peu la face avant. L'autre remet les deux avec `DR F' DR'` ou `DL' F DL`.",
        checks: [
          "Ils voient le coin et l'arête comme une seule pièce.",
          "Ils tournent d'abord la face avant, et ouvrent ensuite l'emplacement.",
        ],
        help: "Pas ensemble ? Ouvre une face, amène l'arête à côté de son coin, et referme. Fais-leur regarder les deux pièces, et pas les mouvements.",
      },
      {
        title: "Les paires plus haut",
        task: "Mélange ton Megaminx, et monte jusqu'au dernier étage. Utilise des paires pour les cinq faces et pour la rangée du haut.",
        checks: [
          "Sur les cinq faces, l'arête de gauche entre d'abord, et ensuite la paire.",
          "Ils cherchent la paire suivante pendant qu'ils en insèrent une.",
        ],
        help: "Celui qui est bloqué insère une pièce après l'autre, comme avant. La paire suivante vient bientôt.",
      },
    ],
  },
  minxFastFace: {
    title: "Tout le haut gris",
    goal: "Tout le monde rend le haut gris avec un ou deux algorithmes.",
    rounds: [
      {
        title: "Le Sune et ses frères",
        task: "Mettez-vous à deux, avec un Megaminx résolu. L'un fait `R U2 R' U' R U' R'` ou `R U R' U R U2' R'`, et tourne un peu le haut. L'autre trouve le cas sur l'aide-mémoire, et résout le haut avec.",
        checks: [
          "Ils regardent les autocollants gris sur les côtés, et pas seulement en haut.",
          "Ils le tiennent comme sur l'image avant de commencer.",
        ],
        help: "Fais-leur dire où regardent les autocollants gris : vers l'avant, vers la droite. Deux cas suffisent pour aujourd'hui.",
      },
      {
        title: "Cinq cas",
        task: "Maintenant les cinq courts de l'aide-mémoire. L'un mélange avec n'importe lequel, l'autre le résout.",
        checks: [
          "Personne n'apprend deux nouveaux cas en même temps.",
          "Pour un autre cas, ils en font un court, et regardent de nouveau.",
        ],
        help: "L'entraîneur de l'application ramène les cas qu'ils ne connaissent pas bien. Cinq minutes par jour valent mieux qu'une heure par semaine.",
      },
    ],
  },
  minxFastLast: {
    title: "Les derniers coins et les dernières arêtes",
    goal: "Tout le monde finit la face grise avec quelques algorithmes.",
    rounds: [
      {
        title: "Les coins",
        task: "Mettez-vous à deux, avec un Megaminx résolu. L'un fait `R2 U2 R2' U R2 U2 R2'`, et tourne le haut. L'autre cherche les deux faces avec une paire, les tient à gauche et derrière à droite, et fait `R2 U2' R2' U' R2 U2' R2'`.",
        checks: [
          "Une paire, ce sont deux coins de la même couleur sur une face.",
          "Ils comptent les paires avant de choisir l'algorithme.",
        ],
        help: "Ces sept mouvements vont deux, deux, deux, un, deux, deux, deux. Fais-leur dire les nombres à voix haute.",
      },
      {
        title: "Les arêtes",
        task: "Maintenant les dernières arêtes. Deux sont en place côte à côte : tiens-les devant et à gauche, et fais `R U R' U R' U' R2 U' R' U R' U R U2'`. Tout le reste demande deux algorithmes.",
        checks: [
          "Les coins vont avec les faces avant qu'ils comptent les arêtes.",
          "Ils savent dans quel sens les trois arêtes doivent aller.",
        ],
        help: "Un seul algorithme suffit pour aujourd'hui : fait deux fois, il va aussi dans l'autre sens.",
      },
    ],
  },
};
