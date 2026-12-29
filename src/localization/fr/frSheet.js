import {
  minxSheet,
  minxSheetLegends,
  minxSheetLists,
  minxSheetPages,
  minxSheetStages,
} from "./frMinxPages.js";

export const sheet = {
  open: "Aide-mémoires à imprimer",
  choose: "Quelle feuille",
  print: "Imprimer ou enregistrer en PDF",
  cube: "Le cube avant les mouvements",
  goal: "Terminé",
  goalBelow: "Terminé, vu d'en dessous",
  notationKey: "Légende des mouvements",
  goalTag: "Objectif",
  goalBelowTag: "Objectif · dessous",
  options: {
    bwSymbols: "Symboles N&B",
    inkSaver: "Éco encre",
  },
  triggers: {
    label: "Séquences fréquentes :",
    hammer: "Le marteau",
  },
  callouts: {
    watchOut: "Pas de panique :",
    stuck: "Bloqué ?",
    tip: "Astuce mémoire :",
  },
  stageCallouts: {
    corners:
      "Un coin coincé en bas ? Tiens-le devant à droite et fais `R U R' U'` une fois pour le remonter.",
    yellowCross:
      "Le sandwich enferme la main droite (`R U R' U'`) entre `F` et `F'`.",
    twistCorners:
      "Le cube semble mélangé en cours de route — c'est normal ! Termine toujours les 4 mouvements (`R' D' R D`) et ne tourne que `U` entre deux coins.",
    miniTwist:
      "Le cube semble mélangé en cours de route — c'est normal ! Termine toujours les 4 mouvements (`R' D' R D`) et ne tourne que `U` entre deux coins.",
    bigFlip:
      "Les étages du bas semblent cassés au milieu et reviennent au dernier mouvement — termine toute la séquence.",
  },
  cards: {
    bigParityTitle: "Repère rapide de parité (étape 3x3)",
    bigParityItems: [
      "1 ou 3 arêtes jaunes en haut → passe à l'étape 5 (parité OLL)",
      "Seulement 2 coins ou 2 arêtes échangés → passe à l'étape 6 (parité PLL)",
    ],
    pyraGuideTitle: "Repérage en 3 secondes",
    pyraGuideItems: [
      "0 autocollant assorti → compare l'avant au côté droit ou gauche (rangée du haut)",
      "2 autocollants assortis → les deux à droite ou les deux à gauche (rangée du milieu)",
      "1 à gauche + 1 à droite → retourner deux arêtes (rangée du bas)",
    ],
    pllGuideTitle: "Repérage rapide",
    pllGuideItems: [
      "Repère d'abord les phares (2 coins assortis) et les blocs 2×1.",
      "Flèches bleues = coins · Flèches sombres = arêtes.",
    ],
    sq1RimNote: "Contour coloré = pièces qui bougent",
  },
  tracker: {
    title: "Ma progression",
    firstSolve: "Première résolution seul :",
    bestTime: "Meilleur temps :",
    mastered: (total) => `Maîtrisés : ____ / ${total}`,
    nextPrefix: "Étape suivante :",
  },
  letterNet: {
    buffer: "Cadre plein = buffer",
    swap: "Cercle pointillé = place d'échange",
  },
  footer: {
    scan: "Leçons 3D interactives et entraîneur",
  },
  pages: {
    firstLayers: "Les deux premiers étages",
    lastLayer: "Le dernier étage",
    fastLayers: "Les deux premiers étages",
    miniWhole: "Toute la méthode",
    pyraWhole: "Toute la méthode",
    skewbWhite: "Le côté blanc",
    skewbYellow: "Les coins jaunes et les centres",
    square1Shape: "De n'importe quelle forme au cube",
    square1Colours: "Les couleurs",
    ...minxSheetPages,
    bigParts: "Le rendre aussi simple qu'un 3x3",
    bigEnd: "Le résoudre comme un 3x3",
    hugeParts: "Les centres",
    hugeEnd: "Les arêtes, puis un 3x3",
    yauParts: "La croix blanche et les centres",
    yauEnd: "Les autres arêtes, puis un 3x3",
    hugeYauParts: "La croix blanche et les centres",
    hugeYauEnd: "Les autres arêtes, puis un 3x3",
  },
  letters: {
    U: "haut",
    D: "bas",
    F: "devant",
    B: "derrière",
    R: "droite",
    L: "gauche",
  },
  moves: {
    once: "`R` un quart de tour, dans le sens des aiguilles d'une montre vu de droite",
    back: "`R'` dans l'autre sens",
    twice: "`R2` deux fois",
  },
  pyramid: {
    picture: "La pyramide avant les mouvements",
    moves: {
      corner:
        "`R` le coin droit, dans le sens des aiguilles d'une montre quand tu regardes sa pointe",
      back: "`R'` dans l'autre sens",
      tip: "`r` seulement la pointe",
    },
  },
  skewb: {
    picture: "Le Skewb avant les mouvements",
    letters: {
      R: "autour du coin en bas à droite",
      L: "autour du coin en bas à gauche",
      U: "autour du coin en haut derrière",
    },
    moves: {
      corner:
        "`R` la moitié du Skewb, dans le sens des aiguilles d'une montre quand tu regardes le coin de la lettre",
      back: "`R'` dans l'autre sens",
      wheel: "`z2` tout le Skewb, un demi-tour comme une roue",
    },
    // For the faster way, which also needs these.
    allLetters: {
      R: "autour du coin en bas à droite",
      L: "autour du coin en bas à gauche",
      U: "autour du coin en haut derrière",
      B: "autour du coin en bas derrière",
    },
    allMoves: {
      corner:
        "`R` la moitié du Skewb, dans le sens des aiguilles d'une montre quand tu regardes le coin de la lettre",
      back: "`R'` dans l'autre sens",
      tip: "`x` le Skewb entier : la face avant va en haut",
      wheel:
        "`z` le Skewb entier comme une roue, vers la droite. `z2` un demi-tour",
    },
  },
  megaminx: minxSheet,
  square1: {
    picture: "Les étages du Square-1 avant les mouvements",
    signs: [
      "Une arête a une largeur de 1, un coin de 2",
      "3 est un quart de tour, 6 un demi-tour",
      "Avec un moins : dans l'autre sens",
      "Ligne en pointillés : ici, `/` coupe",
    ],
    moves: {
      top: "`(3,0)` l'étage du haut, dans le sens des aiguilles d'une montre vu d'en haut",
      bottom:
        "`(0,3)` l'étage du bas, dans le sens des aiguilles d'une montre vu d'en bas",
      slash: "`/` retourne la moitié droite : le haut et le bas s'échangent",
    },
  },
  otherLetters: {
    r: "le côté droit et la tranche à côté, ensemble",
    l: "le côté gauche et la tranche à côté, ensemble",
    f: "l'avant et la tranche derrière, ensemble",
    u: "le haut et la couche en dessous, ensemble",
    d: "le bas et la couche au-dessus, ensemble",
    M: "la tranche du milieu entre gauche et droite, dans le sens de `L`",
    x: "tout le cube, dans le sens de `R`",
    y: "tout le cube, dans le sens de `U`",
    E: "la tranche du milieu entre haut et bas, dans le sens de `D`",
    "2R": "seulement la tranche à côté du côté droit, dans le sens de `R`. `2L`, `2U`, `2D` et `2F` sont pareils sur les autres côtés.",
  },
  // For the sheets with a table of letters.
  blind: {
    // Instead of the name of the level.
    names: { blindT: "Méthode T" },
    // Whose idea it is.
    credits: { blindT: "Trouvée par DrSiroukane" },
    plan: {
      holdCorner:
        "Tiens le cube avec le coin blanc, bleu et rouge en bas, derrière à gauche, le blanc vers le bas. Il reste ainsi jusqu'à la fin.",
      holdCentres:
        "Tiens le cube avec le centre jaune en haut et le vert devant, jusqu'à la fin.",
      follow:
        "Regarde l'autocollant au buffer, la place où tu commences. Où doit-il aller ? Écris cette lettre. Va à cette place, et lis la suivante. Arrête-toi quand tu trouves un autocollant du buffer.",
      loop: "D'autres pièces sont encore mal placées ? Continue avec une lettre de n'importe laquelle. Ce cycle finit quand tu reviens à la même pièce, et tu écris aussi cette dernière lettre.",
      remember:
        "Fais un mot avec deux lettres à la fois, et une histoire avec les mots. Dis-la deux fois dans ta tête, et ferme les yeux.",
      solveMini: "Pour chaque lettre : vas-y, fais l'échange, et reviens.",
      solveWhole:
        "Retiens d'abord les coins, puis les arêtes. Résous-les dans l'autre sens : les arêtes, la parité si leur nombre est impair, puis les coins.",
      solveT:
        "Retiens d'abord les coins, puis les arêtes. Résous-les dans l'autre sens : les arêtes, encore une T perm si leur nombre est impair, puis les coins.",
      solveBig:
        "Retiens les coins, les demi-arêtes, puis les centres. Résous-les dans l'autre sens : les centres, les demi-arêtes, puis les coins.",
      solveHuge:
        "Retiens d'abord les coins, et les centres de coin en dernier. Résous-les dans l'autre sens, dans l'ordre de ces pages.",
      count:
        "Compte les lettres de chaque sorte. Après un nombre impair vient la parité de cette sorte.",
      solveCornerPairs:
        "Retiens d'abord les coins, puis les arêtes. Résous-les dans l'autre sens : les arêtes, la parité si leur nombre est impair, puis les coins par paires.",
      solveEdgePairs:
        "Retiens d'abord les coins, puis les arêtes. Résous-les dans l'autre sens : les arêtes par paires, la parité si leur nombre est impair, puis les coins.",
    },
    pairs: {
      title: "Deux lettres avec un seul algorithme",
      points: [
        "Entre les crochets, il y a deux parties. Fais la première, puis la deuxième. Ensuite défais la première, et défais la deuxième.",
        "Les mouvements avant les crochets sont le setup. Fais-les d'abord, et défais-les tout à la fin.",
        "Chaque algorithme est une seule fois dans la liste, sous la lettre qui vient en premier dans l'alphabet. Ton mot est dans l'autre sens ? Échange les deux parties entre les crochets.",
        "N'apprends pas des mouvements, cherche l'idée. Une partie est un seul mouvement : l'interchange. Il amène une des trois pièces à la place d'une autre. L'autre partie est l'insertion, qui y amène la troisième.",
        "Il reste une lettre à la fin, les deux lettres sont de la même pièce, ou tu ne connais pas encore le mot ? Résous lettre par lettre, avec les tableaux de la feuille M2.",
        "Exactement trois pièces sont mal placées à la fin ? Une paire est partie dans le mauvais sens. Presque tout est mélangé ? Une partie n'a pas été défaite.",
        "Apprends au plus cinq nouvelles paires par jour, et mélange un cube chaque jour.",
      ],
      written: "Comment les lire",
      start: (start) => `Le buffer est {${start}}.`,
      table:
        "Fais les deux parties, puis défais-les toutes les deux, dans le même ordre. Pour les lettres dans l'autre sens, échange les parties.",
    },
    table:
      "Les tableaux montrent comment y aller. Puis fais l'échange, et reviens : les mêmes mouvements dans l'ordre inverse, chacun dans l'autre sens. Après `F R'`, c'est `R F'`.",
    places: (start, spot) =>
      `Le buffer est {${start}}, et la place d'échange est {${spot}}.`,
    notes: {
      tCorners:
        "L'échange est le même que pour les arêtes. Quand il vient, {C} et les deux arêtes qu'il bouge aussi doivent être à leur place.",
      centres:
        "La couleur te dit seulement le côté. Écris une lettre de ce côté où cette couleur manque encore. Le buffer est jaune trop tôt ? Continue à n'importe quelle place mal placée, d'abord en haut.",
      edgeCentres: "Ils suivent les mêmes règles que les centres de coin.",
    },
    swap: "L'échange :",
    onlySwap: "seulement l'échange",
    own: "Celles-ci ont tous leurs mouvements ici, sans l'échange.",
    trade:
      "Comme deuxième lettre d'un mot, deux d'entre elles échangent leurs mouvements :",
    repair: "Après un nombre impair de lettres :",
  },
  openSide:
    "Un autocollant à côté d'un cube est sur un côté caché, déplié comme la page d'un livre.",
  tick: "Coche la case quand tu sais le faire sans regarder.",
  lists: {
    lastLayer: [
      "Quand les deux premiers étages sont finis, ces quatre parties terminent le dernier. Fais-les l'une après l'autre.",
      "Les dessins montrent le haut vu d'en haut, avec l'avant en bas. Tourne seulement le haut jusqu'à ce qu'il ressemble à l'un d'eux, puis fais les mouvements. Une barre jaune est un autocollant jaune sur le côté.",
      "Une flèche montre une pièce qui doit changer de place. Avant les dernières arêtes, tourne seulement le haut jusqu'à ce que les coins correspondent à leurs centres. Puis tourne tout le cube jusqu'à ce qu'il ressemble au dessin.",
    ],
    lastPieces: [
      "Quand tout le haut est jaune, l'un de ces 21 algorithmes fait le reste.",
      "Les dessins montrent le haut vu d'en haut, avec l'avant en bas. Une flèche montre une pièce qui doit changer de place. Tes couleurs peuvent être différentes, mais les barres forment le même motif.",
      "Tourne seulement le haut jusqu'à ce qu'il ressemble au dessin, fais les mouvements, puis tourne encore le haut jusqu'à ce que tous les côtés correspondent.",
    ],
    wholeTop: [
      "Quand les deux premiers étages sont finis, l'un de ces 57 algorithmes rend tout le haut jaune.",
      "Les dessins montrent le haut vu d'en haut, avec l'avant en bas. Une barre jaune est un autocollant jaune sur le côté, et le gris est une autre couleur.",
      "Tourne seulement le haut jusqu'à ce qu'il ressemble au dessin, puis fais les mouvements.",
    ],
    fullPairs: [
      "Les 41 cas d'une paire. Les quatre premiers sont ceux du niveau 2, et chaque autre cas finit comme l'un d'eux ou entre d'un seul coup.",
      "Tiens la place de la paire devant à droite. Le coin est en haut ? Alors tourne le haut jusqu'à ce qu'il soit au-dessus de cette place. Tes couleurs peuvent être différentes.",
      "« Différentes » et « même couleur » parlent du haut : compare ce que le coin et l'arête y montrent.",
    ],
    topCorners: [
      "Quand les deux premiers étages sont finis et qu'il y a une croix jaune en haut, l'un de ces algorithmes rend le haut jaune et met les coins à leur place. Il ne reste que les arêtes.",
      "Cherche d'abord les autocollants jaunes, puis compare les barres à côté des coins. Tes couleurs peuvent être différentes. Le vert et le bleu sont opposés, l'orange et le rouge aussi. Toutes les autres sont voisines.",
      "Aucun dessin ne va ? Alors les coins sont à leur place après l'algorithme que tu connais pour le haut jaune.",
    ],
    winterTop: [
      "Quand il ne manque que la dernière paire, qu'elle est assemblée en haut et qu'il y a une croix jaune, l'un de ces algorithmes met la paire en place et rend tout le haut jaune.",
      "Tourne seulement le haut jusqu'à ce que la paire soit devant à gauche. Sa place est en dessous, devant à droite.",
      "Les noms disent où les trois autres coins montrent du jaune : devant à droite, puis derrière à droite, puis derrière à gauche.",
    ],
    oneHand: [
      "Quand tu résous d'une seule main, avec le cube dans la main gauche. Ces algorithmes remplacent ceux qui tournent le côté gauche, l'arrière ou la tranche du milieu. Tous les autres restent comme sur tes autres aide-mémoire.",
      "Pour les paires, `R` et `U` suffisent. Regarde l'arête en haut, et tourne le cube entier jusqu'à ce que la couleur de son côté soit à droite. Si la place est devant, commence par `R` et finis par `R'`. Si elle est derrière, commence par `R'` et finis par `R`.",
      "Pour les dessins, tourne seulement le haut jusqu'à ce qu'il ressemble à l'un d'eux. Ils montrent le haut vu d'en haut, avec l'avant en bas. Une barre jaune est un autocollant jaune sur le côté, et une flèche montre une pièce qui doit changer de place.",
    ],
    mini: [
      "Pour un 2x2 avec quatre autocollants blancs en bas. Les côtés ne doivent pas encore correspondre. Rends d'abord le haut jaune, puis finis tous les côtés.",
      "Les dessins montrent le haut vu d'en haut, avec l'avant en bas. Tourne seulement le haut jusqu'à ce qu'il ressemble au dessin.",
      "Avec deux rangées de barres, celles de l'intérieur sont l'étage du haut et celles de l'extérieur l'étage du bas. Deux couleurs égales côte à côte sont une paire. Tes couleurs peuvent être différentes.",
    ],
    pyraFast: [
      "Quand le côté jaune est fait, l'un de ces cinq algorithmes finit la pyramide. Tourne d'abord seulement le haut jusqu'à ce que son centre corresponde aux côtés en dessous.",
      "Juste sous la pointe du haut, chaque côté a une rangée : arête, centre, arête. C'est la rangée du haut. Un autocollant d'arête de la même couleur que le centre à côté est assorti.",
      "Compte les autocollants assortis de tous les côtés. Puis tourne toute la pyramide jusqu'à ce qu'elle ressemble au dessin. Les dessins la montrent vue d'en haut, avec l'avant en bas.",
    ],
    skewbFast: [
      "Le côté blanc est fini, et il reste en bas. Oriente d'abord tous les coins jaunes, puis finis les cinq centres.",
      "Tourne le Skewb entier jusqu'à ce qu'il ressemble à l'image. Un coin est pointé vers toi : tu vois donc le haut, la face avant à gauche, et le côté droit.",
      "Trois centres en ligne : tiens devant celui du milieu, et en haut celui qui doit aller devant. Tout ce qui n'est pas sur la feuille demande deux algorithmes : amène un centre à sa place finale, et regarde de nouveau.",
    ],
    square1Fast: [
      "La forme du cube est revenue, et les coins blancs sont en bas. À partir d'ici, regarde toujours les deux étages. Le chemin jusqu'au cube est sur la première feuille.",
      "Chaque image montre à gauche l'étage du haut, vu d'en haut, avec le devant en bas. À droite, il y a l'étage du bas, comme tu le vois quand tu bascules le puzzle vers l'arrière, avec le devant en haut. Tourne chaque étage de 3 ou de 6 jusqu'à ce qu'il ressemble à l'image.",
      "Une paire, ce sont deux coins côte à côte avec la même couleur sur leur côté. Rien ne va ? Pour les arêtes, échange une fois deux voisines et regarde de nouveau. Une seule arête blanche en haut, ou un seul étage avec des coins mal placés : c'est sur la première feuille.",
    ],
    ...minxSheetLists,
  },
  legends: {
    ...minxSheetLegends,
    firstLayers: [
      "Tiens le cube avec le jaune en haut, jusqu'à la fin. « Tourne tout le cube » veut dire : le jaune reste en haut, et un autre côté vient devant.",
      "Les autocollants gris ne comptent pas encore. ×2 veut dire : fais tous les mouvements deux fois.",
    ],
    lastLayer: [
      "Les dessins plats montrent le haut vu d'en haut, avec l'avant en bas. Une barre jaune est un autocollant jaune sur le côté.",
      "Le signe ✓ est sur une pièce qui est déjà bonne. Les flèches montrent les pièces qui doivent changer de place.",
    ],
    fastLayers: [
      "Les deux premiers étages avec beaucoup moins de mouvements qu'au niveau 1. Tu devrais déjà savoir résoudre un cube.",
      "Chaque dessin montre le cube avant les mouvements. Le jaune reste en haut, et le gris ne compte pas encore.",
    ],
    miniWhole: [
      "Tiens le cube avec le jaune en haut, jusqu'à la fin. « Tourne tout le cube » veut dire : le jaune reste en haut, et un autre côté vient devant.",
      "Les autocollants gris ne comptent pas encore. ×2 veut dire : fais tous les mouvements deux fois.",
      "Le dessin plat montre le haut vu d'en haut, avec l'avant en bas. Le signe ✓ est sur un coin qui est déjà bon, et les flèches montrent où vont les autres.",
    ],
    pyraWhole: [
      "Tiens la pyramide avec le jaune en bas, jusqu'à la fin. « Tourne toute la pyramide » veut dire : le jaune y reste, et un autre côté vient devant.",
      "Les dessins des étapes la montrent vue d'en haut, avec l'avant en bas. Les autocollants gris ne comptent pas encore. ×2 veut dire : fais tous les mouvements deux fois.",
      "Les couleurs de la tienne sont ailleurs ? N'importe quel côté peut prendre la place du jaune.",
    ],
    skewbWhite: [
      "Tiens le Skewb avec un coin pointé vers toi. Tu vois alors le haut, la face avant à gauche, et le côté droit. Les dessins le montrent comme ça.",
      "Les autocollants gris ne comptent pas encore. Les couleurs du tien sont ailleurs ? Commence quand même par le blanc, et compare les couleurs des pièces entre elles.",
    ],
    skewbYellow: [
      "À partir de maintenant, le côté blanc reste fini. Les trois étapes se font de la même façon : quatre mouvements, un demi-tour comme une roue (`z2`), et les quatre mouvements à l'envers. Fais-les sans t'arrêter.",
      "La flèche montre où va le centre. Les autocollants gris ne comptent pas encore.",
    ],
    square1Shape: [
      "Tiens le Square-1 avec le jaune en haut, et la petite partie de l'étage du milieu devant à gauche. Sur la plupart, elle est rouge. Tiens-le toujours comme ça.",
      "Chaque dessin montre les deux étages avant les mouvements. À gauche, celui du haut vu d'en haut, avec l'avant en bas. À droite, celui du bas comme tu le vois en basculant le puzzle vers l'arrière, avec l'avant en haut. Les pièces grises ne comptent pas encore.",
      "`/` marche seulement si aucun coin n'est en travers de la coupe. Ça ne bouge pas ? Tourne un étage un peu plus loin, sans forcer.",
    ],
    square1Colours: [
      "À partir de maintenant, il redevient toujours un cube. Les pièces entourées changent de place. Les autocollants gris ne comptent pas encore.",
    ],
    bigParts: [
      "Rends d'abord le 4x4 aussi simple qu'un 3x3 : complète les centres, puis réunis les deux moitiés de chaque arête. Tu dois savoir résoudre un 3x3.",
      "Chaque dessin montre le cube avant les mouvements. Les autocollants gris ne comptent pas encore.",
    ],
    bigEnd: [
      "À partir de maintenant, ne tourne que des côtés seuls, comme sur un 3x3. Deux choses peuvent mal tourner ici, qui n'arrivent jamais sur un 3x3 : la parité OLL et la parité PLL. Chacune a ses propres mouvements.",
    ],
    hugeParts: [
      "Rends d'abord le 5x5 aussi simple qu'un 3x3 : complète les centres, puis réunis les trois parties de chaque arête. Connaître le 4x4 aide beaucoup.",
      "Chaque dessin montre le cube avant les mouvements. Les autocollants gris ne comptent pas encore.",
    ],
    hugeEnd: [
      "Maintenant, réunis les trois parties de chaque arête. Sur les dessins des neuf arêtes, seules les parties qui vont ensemble ont des couleurs. Après ça, le cube marche comme un 3x3.",
    ],
    yauParts: [
      "La méthode plus rapide pour un 4x4, quand tu sais déjà en résoudre un : trois arêtes blanches viennent avant les autres centres. L'étape 1 est comme avant : le centre blanc et le centre jaune.",
      "Chaque dessin montre le cube avant les mouvements. Les deux premières étapes sont vues de la gauche, car le blanc est là. Les autocollants gris ne comptent pas encore.",
    ],
    yauEnd: [
      "Le blanc reste maintenant en bas. Sur les dessins des arêtes, seules les moitiés qui comptent ont des couleurs.",
    ],
    hugeYauParts: [
      "La méthode plus rapide pour un 5x5, quand tu sais déjà en résoudre un : trois arêtes blanches viennent avant les autres centres. L'étape 1 est comme avant : le centre blanc et le centre jaune.",
      "Chaque dessin montre le cube avant les mouvements. Les deux premières étapes sont vues de la gauche, car le blanc est là. Les autocollants gris ne comptent pas encore.",
    ],
    hugeYauEnd: [
      "Le blanc reste maintenant en bas. Sur les dessins des arêtes, seules les parties qui comptent ont des couleurs. Les dessins plats montrent le haut vu d'en haut, avec l'avant en bas.",
    ],
  },
  stages: {
    cross: {
      cases: {
        up: "D'abord : les quatre autour du jaune",
        down: "Puis : chacune descend",
      },
      points: [
        "Monte une arête blanche autour du centre jaune. À l'étage du milieu, tourne le côté à côté d'elle pour qu'elle monte, avec le blanc en haut. En bas, tourne son côté deux fois.",
        "Une autre arête blanche est au-dessus ? Tourne d'abord le haut.",
        "Le blanc regarde sur le côté, en haut ou en bas ? Tourne ce côté une fois, et l'arête est à l'étage du milieu.",
        "Les quatre sont en haut ? Tourne seulement le haut jusqu'à ce que la couleur de côté d'une arête soit au-dessus de son centre. Puis tourne ce côté deux fois.",
      ],
    },
    corners: {
      cases: {
        right: "Blanc à droite",
        top: "Blanc en haut",
        front: "Blanc devant",
      },
      points: [
        "La place d'un coin blanc est en bas, entre les centres de ses deux autres couleurs.",
        "Tourne seulement le haut jusqu'à ce qu'il soit juste au-dessus. Puis tourne tout le cube pour qu'il soit devant à droite.",
        "Répète les quatre mouvements jusqu'à ce que le blanc soit en bas.",
      ],
    },
    middle: {
      cases: {
        right: "Sa couleur du haut est à droite :",
        left: "Sa couleur du haut est à gauche :",
      },
      points: [
        "Prends une arête du haut sans jaune. Tourne seulement le haut jusqu'à ce que sa couleur de côté corresponde au centre en dessous.",
        "Tourne tout le cube pour que ce côté soit devant.",
        "Toutes les arêtes du haut ont du jaune, mais l'étage n'est pas fini ? Mets-en une là où l'arête est mal placée, et celle-ci sort.",
      ],
    },
    yellowCross: {
      cases: {
        line: "Une ligne, de gauche à droite",
        angle: "Un L, derrière et à gauche",
        dot: "Seulement le centre : fais-le une fois, et tu obtiens un L",
      },
      points: [
        "Regarde seulement les arêtes jaunes en haut. Les côtés n'ont pas encore besoin de correspondre.",
        "Tourne seulement le haut jusqu'à ce qu'il ressemble à un des dessins.",
      ],
    },
    yellowEdges: {
      cases: {
        neighbours: "Côte à côte : ✓ derrière et à droite",
        opposite: "Face à face : fais-le une fois, puis recommence cette étape",
      },
      points: [
        "Tourne seulement le haut jusqu'à ce qu'exactement deux arêtes correspondent à leurs centres.",
        "Tourne tout le cube pour que ces deux-là soient où le dessin a un ✓.",
        "À la fin, tourne seulement le haut jusqu'à ce que les quatre correspondent.",
      ],
    },
    placeCorners: {
      cases: {
        cycle: "✓ devant à droite",
      },
      points: [
        "Un coin est bon s'il est entre les centres de ses trois couleurs, même mal orienté.",
        "Tourne tout le cube, pas seulement le haut, pour qu'un bon coin soit devant à droite.",
        "Pas encore tous bons ? Les mêmes mouvements encore une fois, avec le même coin.",
        "Aucun n'est bon ? Fais les mouvements une fois, et il y en aura un.",
      ],
    },
    twistCorners: {
      cases: {
        right: "Jaune à droite",
        front: "Jaune devant",
      },
      points: [
        "Tourne tout le cube pour qu'un coin mal orienté soit devant à droite. Répète les quatre mouvements jusqu'à ce que son jaune soit en haut.",
        "Continue à tenir le cube comme ça. Pour le coin suivant, tourne seulement le haut.",
        "À la fin, tourne seulement le haut jusqu'à ce que tous les côtés correspondent. Ton cube est résolu !",
      ],
    },
    shortCross: {
      cases: {
        middle: "À l'étage du milieu, un tour chacune :",
        flippedTop: "En haut, avec le blanc devant :",
        flippedBottom: "En bas, avec le blanc devant :",
      },
      points: [
        "Descends les arêtes blanches directement en bas. Cela prend environ 6 mouvements au lieu de 11.",
        "Le blanc regarde sur le côté, en haut ou en bas ? Fais passer l'arête par l'étage du milieu.",
        "Elles n'ont pas à correspondre tout de suite. En tournant vers la droite, l'ordre est toujours vert, orange, bleu, rouge. Tourne le bas une seule fois, à la fin.",
        "Avant le premier mouvement, trouve les quatre et prévois les deux premières.",
      ],
    },
    pairs: {
      cases: {
        joinedFront: "Formée, devant :",
        joinedRight: "Formée, à droite :",
        apartBack: "Blanc à droite :",
        apartLeft: "Blanc devant :",
      },
      points: [
        "Une paire, c'est un coin blanc et l'arête qui a ses deux autres couleurs. Tiens sa place en bas, devant à droite.",
        "Formée veut dire : l'un à côté de l'autre, avec les mêmes couleurs des deux côtés.",
        "Sur les deux autres dessins, le coin et l'arête ont des couleurs différentes en haut. Les mouvements les réunissent et les insèrent.",
        "Tourne seulement le haut jusqu'à ce que ça ressemble à un des dessins. Aucun ne va ? Regarde la partie suivante, ou commence par une autre paire.",
      ],
    },
    freePairs: {
      cases: {
        whiteUp: "Blanc en haut :",
        cornerIn: "Le coin est déjà en bas :",
        edgeIn: "L'arête est déjà en bas :",
        bothIn: "Les deux y sont, mais l'arête est retournée :",
      },
      points: [
        "C'est plus long, mais l'idée est toujours la même : sors les pièces, réunis-les, et insère-les.",
        "Une pièce est coincée en bas à une autre place ? Tiens cette place devant à droite. `R U R'` amène la pièce en haut.",
        "Les autres places marchent aussi, sans tourner tout le cube. Une paire formée devant va à gauche avec `L' U L`. Une paire formée derrière va à droite avec `R' U R`, ou à gauche avec `L U' L'`.",
      ],
    },
    miniLayer: {
      cases: {
        right: "Blanc à droite",
        top: "Blanc en haut",
        front: "Blanc devant",
      },
      points: [
        "Prends n'importe quel coin blanc et tiens-le avec le blanc en bas. Il est toujours bon, et les trois autres vont à côté de lui.",
        "Tiens une place vide en bas, devant à droite. Il y va le coin blanc qui a les couleurs des deux côtés voisins.",
        "Tourne seulement le haut jusqu'à ce que ce coin soit juste au-dessus. Répète les quatre mouvements jusqu'à ce que le blanc soit en bas.",
        "Coincé en bas ? Tiens-le devant à droite et fais-les une fois. Il est alors en haut.",
      ],
    },
    miniPlaces: {
      cases: {
        cycle: "✓ devant à droite",
      },
      points: [
        "Un coin est bon s'il est au-dessus du coin blanc qui a les deux mêmes couleurs de côté, même s'il est mal orienté.",
        "Tourne seulement le haut jusqu'à ce qu'exactement un coin soit bon. Il y en a deux ? Continue de tourner.",
        "Tourne tout le cube pour que ce coin soit devant à droite, et fais les mouvements. Pas encore tous bons ? Recommence avec le même coin.",
        "Jamais exactement un ? Fais les mouvements une fois, puis regarde de nouveau.",
      ],
    },
    miniTwist: {
      cases: {
        right: "Jaune à droite",
        front: "Jaune devant",
      },
      points: [
        "Tourne tout le cube pour qu'un coin mal orienté soit devant à droite. Répète les quatre mouvements jusqu'à ce que son jaune soit en haut.",
        "Maintenant, garde le cube tenu ainsi. Pour le coin suivant, tourne seulement le haut.",
        "À la fin, tourne seulement le haut jusqu'à ce que tous les côtés correspondent. Ton cube est résolu !",
      ],
    },
    pyraTips: {
      cases: {
        tip: "Pointe à tourner :",
        front: "Jaune devant :",
        right: "Jaune à droite :",
      },
      points: [
        "De chaque côté, une pointe et le centre juste en dessous doivent avoir la même couleur. Sinon, tourne la pointe.",
        "Tourne ensuite les coins de gauche, de droite et de derrière jusqu'à ce que leur jaune soit en bas.",
        "Encore faux ? Un tour de plus dans le même sens.",
      ],
    },
    pyraBottom: {
      cases: {
        left: "L'arête est à gauche :",
        right: "L'arête est à droite :",
      },
      points: [
        "Tiens un emplacement vide en bas devant. Il lui faut l'arête jaune qui a la couleur des deux centres voisins.",
        "Tourne seulement le haut jusqu'à ce que cette couleur soit face à toi, et pas le jaune. Regarde les dessins.",
        "Déjà en bas, mais mal placée ? Tiens-la devant, et `R U' R'` la fait remonter.",
        "Tourne toute la pyramide, et passe au suivant.",
      ],
    },
    pyraPlaces: {
      cases: {
        once: "Elles doivent tourner dans ce sens",
        twice: "Elles doivent tourner dans l'autre sens",
      },
      points: [
        "Tourne seulement le haut jusqu'à ce que son centre corresponde aux côtés en dessous.",
        "Chaque arête du haut est entre les deux côtés qui ont ses couleurs ? Passe à l'étape suivante, même si certaines sont retournées.",
        "Sinon, fais les mouvements, depuis n'importe quel côté. Dans le doute, fais-les une fois et regarde de nouveau.",
      ],
    },
    pyraFlip: {
      cases: {
        two: "✓ derrière",
      },
      points: [
        "Soit la pyramide est résolue, soit exactement deux arêtes sont retournées.",
        "Tourne toute la pyramide pour que ces deux-là soient à gauche et à droite de la face avant.",
        "Fais les huit mouvements d'une traite : résolu !",
      ],
    },
    skewbStart: {
      cases: {
        front: "À gauche, blanc devant :",
        right: "À droite, blanc à droite :",
      },
      points: [
        "Tiens le centre blanc en bas. Souvent, un coin blanc est déjà à côté, aussi avec le blanc en bas. Alors passe à l'étape suivante.",
        "Sinon, tourne tout le Skewb jusqu'à ce qu'il ressemble à un des dessins.",
        "Aucun coin comme ça ? Fais `U`, et regarde de nouveau.",
      ],
    },
    skewbLayer: {
      cases: {
        front: "À gauche, blanc devant :",
        right: "À droite, blanc à droite :",
        left: "À gauche, blanc à gauche :",
        back: "À droite, blanc derrière :",
      },
      points: [
        "Tiens un emplacement vide en bas devant. Les coins finis à côté montrent les couleurs qu'il lui faut. Trouve ce coin en haut.",
        "Déjà en bas, mais mal placé ? Tiens-le devant. Blanc devant : `R U' R'` le fait sortir. Blanc à droite : c'est `L' U L`.",
        "Blanc en haut ? À gauche `R U' R'`, à droite `L' U L`. Puis regarde de nouveau.",
        "Tourne tout le Skewb, et passe au suivant. Le blanc reste en bas.",
      ],
    },
    skewbCorners: {
      cases: {
        two: "Deux sont mal orientés : celui en haut à gauche a du jaune sur le dessus, celui en bas à droite sur le côté droit",
        four: "Les 4 sont mal orientés : fais les mouvements, tourne-le comme une roue jusqu'à revoir ce dessin, et refais-les",
      },
      points: [
        "Tiens maintenant les coins jaunes devant, et le blanc derrière.",
        "Tourne le Skewb comme une roue jusqu'à ce qu'il ressemble à un des dessins.",
      ],
    },
    skewbTop: {
      cases: {
        top: "Le centre jaune est en haut",
      },
      points: [
        "Le centre jaune est déjà devant ? Passe à l'étape suivante.",
        "Sinon, tourne le Skewb comme une roue jusqu'à ce que le centre jaune soit en haut. Les coins jaunes restent devant.",
      ],
    },
    skewbSides: {
      cases: {
        one: "Un seul est bon : tiens-le derrière",
        none: "Aucun n'est bon : fais les mouvements une fois, et regarde de nouveau",
      },
      points: [
        "Tiens le blanc et le jaune à gauche et à droite. Les mouvements sont les mêmes qu'avant.",
        "Un des 4 autres centres est bon ? Fais rouler le Skewb jusqu'à ce qu'il soit derrière.",
        "Le centre du haut doit avoir la couleur des coins de devant. Sinon, retourne d'abord le Skewb : `z2`.",
      ],
    },
    sq1Star: {
      cases: {
        below:
          "3 en bas : tiens-les à droite, fais-les monter, puis passer à gauche",
        longer:
          "3 en haut à gauche, mais pas encore 3 en bas : la rangée s'allonge",
        last: "3 en haut à gauche, 3 en bas à droite : une étoile",
      },
      points: [
        "Seule la forme compte maintenant. Cherche 3 coins côte à côte. Il n'y en a pas ? Tourne un peu les étages, fais `/`, et regarde de nouveau.",
        "Ils sont en haut ? Tourne-les à gauche de la coupe, où `/` ne peut pas les atteindre. À partir de là, l'étage du haut ne tourne plus.",
        "Tourne maintenant seulement l'étage du bas et fais `/`, jusqu'à ce que 3 coins soient aussi côte à côte en bas. Tiens-y un coin à gauche de la coupe, là où un autre arrive à côté de lui.",
      ],
    },
    sq1Shape: {
      cases: {
        none: "0 : les deux derrière, de chaque côté de la coupe",
        one: "1 : un devant contre la coupe, les deux à droite",
        two: "2 : les deux derrière, la coupe au milieu",
        three: "3 : un devant contre la coupe, l'autre derrière à gauche",
        four: "4 : un à gauche, un à droite",
      },
      points: [
        "Regarde l'étage du bas. Compte les arêtes entre ses deux coins, par le chemin le plus court : 0, 1, 2, 3 ou 4.",
        "Tourne l'étage du bas jusqu'à ce qu'il ressemble au dessin avec ce nombre. En haut, il suffit que la coupe soit libre.",
        "Puis fais ses mouvements. Les couleurs ne comptent pas.",
      ],
    },
    sq1Corners: {
      cases: {
        two: "Deux et deux côte à côte :",
        one: "Un seul blanc est en haut :",
        four: "Les quatre sont en haut :",
      },
      points: [
        "D'abord le petit tour `(1,0)`, pour que `/` garde la forme. Tourne ensuite seulement de 3 ou de 6. À la fin, `(-1,0)` le remet bien droit.",
        "Tourne les étages jusqu'à ce que ça ressemble à un dessin, et fais ses mouvements. Autre chose ? Fais `(1,0)` et `/`, et regarde de nouveau.",
      ],
    },
    sq1Edges: {
      cases: {
        two: "Deux face à face, en haut et en bas :",
        one: "Sinon : blanche en haut à droite, jaune en bas devant :",
      },
      points: [
        "Tourne les étages de 3 ou de 6 jusqu'à ce que ça ressemble à un dessin.",
        "Il reste des arêtes blanches en haut ? Refais pour chacune les mouvements du deuxième dessin.",
      ],
    },
    sq1Places: {
      cases: {
        top: "En haut :",
        bottom: "En bas :",
      },
      points: [
        "Deux coins côte à côte forment une paire s'ils ont la même couleur sur leur côté. Un étage avec quatre paires est fini.",
        "Il y a une paire ? Tiens-la derrière. Les deux autres coins changent de place.",
        "Aucune paire ? Fais les mouvements une fois, et regarde de nouveau.",
      ],
    },
    sq1Sides: {
      cases: {
        both: "Devant et à droite, en haut et en bas :",
        last: "Seulement deux en haut sont encore mal placées (parité) :",
      },
      points: [
        "Chaque arête va entre les deux coins qui ont sa couleur. Finis d'abord l'étage du bas, puis celui du haut.",
        "Les mouvements changent toujours les deux étages. Pour celui du haut, fais-les donc deux fois, et entre les deux ne tourne que lui. Celui du bas est alors de nouveau bon.",
        "À la fin, tourne les deux étages jusqu'à ce qu'ils aillent avec la moitié gauche de l'étage du milieu.",
      ],
    },
    sq1Middle: {
      cases: {
        turned: "La moitié droite est à l'envers :",
      },
      points: [
        "Il est droit ? Alors tu as fini ! Sinon, fais ces mouvements. Tout s'en va et revient.",
      ],
    },
    bigFirst: {
      cases: {
        lift: "Blanc en haut, deux à la fois :",
        two: "Jaune en haut, deux à la fois :",
        one: "Il n'en manque qu'une :",
      },
      points: [
        "Seules les couleurs comptent : chaque pièce blanche peut aller n'importe où dans le centre blanc. Construis une moitié en haut, à gauche.",
        "Amène deux autres pièces blanches devant, l'une au-dessus de l'autre à droite. `r` monte les deux.",
        "Maintenant, retourne tout le cube et construis le jaune en haut. `r'` à la fin complète de nouveau le blanc en bas.",
        "Tourne d'abord seulement le haut : pour deux pièces, les places libres sont à gauche. Pour une seule, la place libre est derrière à gauche.",
      ],
    },
    bigSides: {
      cases: {
        two: "Deux à la fois :",
        one: "Il n'en manque qu'une :",
      },
      points: [
        "Tiens le blanc à gauche et le jaune à droite. Alors `r` ne peut pas les casser. `x` amène le centre suivant en haut.",
        "L'ordre compte. Avec le blanc en bas et le vert devant, l'orange est à droite, le bleu derrière et le rouge à gauche. Un coin le montre aussi.",
        "À la fin, tiens les deux derniers centres en haut et devant. Chaque pièce qui monte en fait descendre une mauvaise.",
      ],
    },
    bigEdges: {
      cases: {
        pair: "Les deux moitiés sont en haut : fais les mouvements",
        over: "Une en haut, une en bas : d'abord ceux-ci",
      },
      points: [
        "Deux moitiés avec les deux mêmes couleurs vont ensemble. Seules celles-ci ont des couleurs sur les dessins. Amène l'une devant à gauche, et l'autre devant à droite.",
        "Pour ça, ne tourne que des côtés seuls. Ils ne cassent jamais un centre ni une arête finie.",
        "Les deux arêtes de devant ne doivent pas encore être finies. Les mouvements réunissent les moitiés à droite.",
        "Les deux dernières arêtes se terminent ensemble.",
      ],
    },
    bigRest: {
      cases: {},
      points: [
        "Tous les centres sont complets, et les deux moitiés de chaque arête sont pareilles.",
        "Maintenant, c'est un 3x3 avec de grands centres : la croix blanche, les coins blancs, l'étage du milieu, puis le haut. L'aide-mémoire du 3x3 montre chaque étape.",
        "Quelque chose semble impossible à la croix jaune ou aux coins jaunes ? Alors regarde en dessous.",
      ],
    },
    bigFlip: {
      cases: {
        edge: "L'arête de devant est à l'envers",
      },
      points: [
        "Une ou trois arêtes sont jaunes en haut à la croix jaune ? Alors une arête est à l'envers. Ça arrive dans la moitié des résolutions.",
        "Trois sont jaunes : tiens la mauvaise devant. Une seule est jaune : tiens n'importe quelle autre devant.",
      ],
    },
    bigSwap: {
      cases: {
        edges:
          "Les arêtes de devant et de derrière doivent échanger leurs places",
      },
      points: [
        "Exactement deux coins jaunes sont bons, ou aucun même après les mouvements de cette étape ? Alors deux arêtes sont échangées. Ça aussi, ça arrive dans la moitié des résolutions.",
        "Fais quand même ces mouvements. Puis aligne de nouveau les arêtes jaunes, et continue.",
        "Seules deux arêtes opposées sont mauvaises tout à la fin ? Tiens-les devant et derrière, et ces mouvements résolvent le cube.",
      ],
    },
    hugeFirst: {
      cases: {
        three: "Trois à la fois :",
        two: "Deux à la fois :",
        corner: "Une pièce de coin :",
        side: "Une pièce de côté :",
      },
      points: [
        "La pièce au milieu de chaque côté ne bouge jamais. Elle montre la couleur de son centre. Construis d'abord le blanc, puis le jaune de l'autre côté.",
        "Tiens en haut le centre que tu construis. Les nouvelles pièces sont devant, à droite du milieu.",
        "Tourne l'avant et le haut jusqu'à ce que le cube ressemble à l'un des dessins. Alors le centre du bas reste complet.",
        "Les pièces de coin et les pièces de côté n'échangent jamais leurs places entre elles.",
      ],
    },
    hugeSides: {
      cases: {
        hold: "Blanc à gauche :",
        last: "Les deux derniers : un en haut, un devant",
      },
      points: [
        "Tiens le blanc à gauche et le jaune à droite. Alors `r`, `l` et `M` ne peuvent pas les casser. `x` amène le centre suivant en haut.",
        "Utilise les quatre sortes de mouvements de la première étape.",
        "Chaque pièce qui monte en fait descendre une mauvaise, donc les deux derniers centres se complètent ensemble.",
      ],
    },
    hugeEdges: {
      cases: {
        upper: "La partie extérieure est en haut :",
        lower: "La partie extérieure est en bas :",
        over: "La même couleur devant : d'abord ceux-ci",
      },
      points: [
        "Une arête, c'est un milieu et deux parties extérieures avec les deux mêmes couleurs. Tiens un milieu devant à droite, et une de ses parties extérieures devant à gauche.",
        "Devant, les deux doivent montrer des couleurs différentes. Sinon, retourne d'abord l'arête de droite.",
        "Les parties réunies vont en haut, et une arête du haut descend. Elle ne doit pas encore être finie : avec `u'` c'est celle de droite, et avec `d` celle de derrière.",
        "Continue jusqu'à ce que neuf des douze arêtes soient complètes.",
      ],
    },
    hugeLast: {
      cases: {
        exchange:
          "Les parties en haut à gauche et en bas à droite échangent leurs places :",
        flip: "Il reste une arête, et ses parties extérieures sont à l'envers :",
      },
      points: [
        "Maintenant, il n'y a souvent plus d'arête libre en haut. Alors échange des parties entre les deux arêtes de devant.",
        "Le milieu de l'arête de droite se retourne. Continue jusqu'à ce que les douze arêtes soient complètes.",
        "Il ne reste qu'une arête, et rien n'aide ? Ça arrive dans la moitié des résolutions. Tiens-la devant en haut, et fais les longs mouvements.",
      ],
    },
    hugeRest: {
      cases: {},
      points: [
        "Tous les centres et toutes les arêtes sont complets. À partir de maintenant, ne tourne que des côtés seuls.",
        "Résous-le comme un 3x3 : la croix blanche, les coins blancs, l'étage du milieu, puis le haut. L'aide-mémoire du 3x3 montre chaque étape.",
      ],
    },
    yauThree: {
      cases: {
        pair: "Les deux moitiés sont devant :",
        turnFirst: "Une moitié est sur le côté droit :",
        order: "La place libre n'est pas devant :",
      },
      points: [
        "Tiens le blanc à gauche et le jaune à droite. Assemble trois arêtes blanches, et mets-les autour du centre blanc. La quatrième place reste vide.",
        "`r` ne déplace que des moitiés droites. Il les atteint devant et derrière, en haut et en bas. Amène d'abord les autres là.",
        "Elles doivent se suivre comme sur un cube résolu : avec le vert devant, le rouge est en haut, le bleu derrière et l'orange en bas.",
      ],
    },
    yauSides: {
      cases: {
        gap: "Le trou est en haut :",
        bring: "L'avant doit tourner :",
      },
      points: [
        "Garde la place vide en haut, à gauche. Alors `U` ne casse rien. Utilise seulement `r` et `U`, comme pour tes premiers centres.",
        "`x L` amène le côté suivant en haut, et `x' L'` revient. Le trou reste en haut.",
        "L'ordre des centres est celui des arêtes blanches : vert, orange, bleu, rouge.",
      ],
    },
    yauCross: {
      cases: {
        right: "En haut à gauche, en bas à droite :",
        left: "En haut à droite, en bas à gauche :",
      },
      points: [
        "Tous les centres sont complets, donc `r` ne tourne plus seul. Tiens le blanc en bas, avec le trou devant.",
        "Amène une moitié devant à gauche, et l'autre devant à droite. L'une doit être en haut, et l'autre en bas.",
        "Puis tourne l'arête terminée au-dessus du trou, et descends-la avec `F2`.",
      ],
    },
    yauEdges: {
      cases: {
        join: "En haut à gauche, en bas à droite :",
        left: "En haut à droite, en bas à gauche :",
        choose: "Deux arêtes d'un coup :",
        lastTwo: "Il ne reste que deux arêtes :",
      },
      points: [
        "Il reste huit arêtes. Les mêmes mouvements les assemblent.",
        "L'arête du haut à droite descend, et `u` la sépare. Elle ne doit donc pas encore être terminée.",
        "Regarde les deux moitiés qui restent. Une arête du haut qui a exactement ces deux-là s'assemble aussi. Tourne-la d'abord à droite.",
        "Quand tu as tourné un côté, ramène-le toujours. Alors la croix blanche reste.",
      ],
    },
    yauRest: {
      cases: {
        single: "Le L de la croix jaune :",
        flipped: "Une arête est à l'envers :",
        swapped: "Deux arêtes sont échangées :",
      },
      points: [
        "Continue comme sur un 3x3 : les paires du niveau 2, puis le dernier étage.",
        "Une ou trois arêtes sont jaunes à la croix jaune ? Tiens la mauvaise devant, et fais les longs mouvements.",
        "Les dernières arêtes ne donnent aucun cas que tu connais ? Fais les mouvements pour deux arêtes échangées, et ça va.",
        "Pour les dernières arêtes, `M` tourne les deux couches intérieures ensemble.",
      ],
    },
    hugeYauThree: {
      cases: {
        middle: "Deux parties sont devant, en bas :",
        turnFirst: "Deux parties sont sur le côté droit :",
      },
      points: [
        "Tiens le blanc à gauche et le jaune à droite. Complète trois arêtes blanches, et mets-les autour du centre blanc. La quatrième place reste vide.",
        "Commence par la partie extérieure de gauche, à côté du côté blanc. `M` lui amène le milieu, et `r` l'autre partie extérieure.",
        "Elles doivent se suivre comme sur un cube résolu : avec le vert devant, le rouge est en haut, le bleu derrière et l'orange en bas.",
      ],
    },
    hugeYauSides: {
      cases: {
        corner: "Une pièce de coin :",
        side: "Une pièce de côté :",
      },
      points: [
        "Garde la place vide en haut, à gauche. Alors `U` ne casse rien.",
        "Trois pièces à la fois : `r U2 r'`. Deux : `r U r'`. Le côté gauche ne tourne jamais ici, donc une pièce de coin a de nouveaux mouvements.",
        "`x L` amène le côté suivant en haut, et `x' L'` revient. Le trou reste en haut.",
      ],
    },
    hugeYauCross: {
      cases: {
        upper: "La partie extérieure est à gauche, en haut :",
        lower: "À gauche, en bas :",
        upperLeft: "À droite, en haut :",
        lowerLeft: "À droite, en bas :",
      },
      points: [
        "Tous les centres sont complets, donc `r` et `M` ne bougent plus. Tiens le blanc en bas, avec le trou devant.",
        "Le milieu reste où il est, et la partie extérieure vient vers lui depuis l'autre côté.",
        "Puis tourne l'arête terminée au-dessus du trou, et descends-la avec `F2`.",
      ],
    },
    hugeYauEdges: {
      cases: {
        choose: "Trois arêtes d'un coup :",
        over: "La même couleur devant : d'abord ceci",
      },
      points: [
        "Il reste huit arêtes. Assemble leurs parties avec les quatre séquences de l'étape d'avant, jusqu'à ce qu'il n'y ait plus que deux arêtes ouvertes.",
        "L'arête du haut à droite descend et reçoit les parties qui restent. Choisis-en donc une qui a les mêmes couleurs, et tourne-la d'abord à droite.",
        "Quand tu as tourné un côté, ramène-le toujours. Alors la croix blanche reste.",
      ],
    },
    hugeYauLast: {
      cases: {
        exchange: "Une en haut, une en bas :",
        flip: "Il reste une arête :",
        swapped: "Les deux en haut : aucun échange n'aide",
      },
      points: [
        "Tiens les deux arêtes ouvertes devant, et échange des parties. Pas fini ? Retourne celle de droite avec `R U R' F R' F' R`, et réessaie.",
        "Les deux parties sont en haut, ou les deux en bas ? Alors fais `R U R'`, les longs mouvements, `R U' R'`, et l'échange à la fin.",
      ],
    },
    hugeYauRest: {
      cases: {
        frontToRight: "Celle de devant va à droite :",
        frontToLeft: "Celle de devant va à gauche :",
        opposite: "Toutes vont du côté opposé :",
        neighbours: "Des voisines changent de place :",
      },
      points: [
        "Continue comme sur un 3x3 : les paires du niveau 2, puis le dernier étage.",
        "Sur un 5x5, `M` n'est qu'une seule tranche fine. Les dernières arêtes ont donc des mouvements avec des côtés seuls.",
        "Commence par les deux premiers. Avec eux, tu peux résoudre les autres aussi, en faisant deux algorithmes.",
      ],
    },
    ...minxSheetStages,
  },
};
