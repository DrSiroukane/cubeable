// The words of the fourth extra level, the 3x3 with one hand. They belong to fr.js.
import { HAND_EDGES, HAND_LAST, HAND_TOP } from "../../solvers/oneHand.js";
import { topCases } from "./frWholeTop.js";

const edgeHolds = {
  frontToRight:
    "Un côté est terminé : tiens-le derrière. La couleur de l'arête de devant va à droite.",
  frontToLeft:
    "Un côté est terminé : tiens-le derrière. La couleur de l'arête de devant va à gauche.",
  opposite: "Aucun côté n'est terminé, et chaque arête va du côté opposé.",
  neighbours:
    "Aucun côté n'est terminé, et chaque arête va juste à côté. Tiens le cube pour que l'arête de devant aille à gauche.",
};

const topHolds = {
  edgesNear: topCases.edgesNear.hold,
  edgesOpposite: topCases.edgesOpposite.hold,
  noEdges: topCases.noEdges.hold,
  dotMiddle: topCases.dotMiddle.hold,
  pLeft:
    "Cinq autocollants jaunes forment un P, dont trois derrière. Devant, toute la rangée du haut est jaune.",
  smallRight: topCases.smallRight.hold,
  lightningLeft:
    "Une ligne jaune va de l'avant à l'arrière. Les coins derrière à gauche et devant à droite sont jaunes aussi. Devant à gauche, le jaune regarde à gauche.",
  pBackLeft:
    "Cinq autocollants jaunes forment un P : trois devant, un à gauche et le centre. Les coins de derrière montrent du jaune sur les côtés gauche et droit.",
  wLeft:
    "Le W jaune a son L devant et à gauche. Il se termine aux coins derrière à gauche et devant à droite. Devant à gauche, le jaune est face à toi.",
};

const lastHolds = {
  aBack:
    "Un coin a une paire assortie des deux côtés : tiens-le devant à gauche. Le côté avec deux coins assortis est derrière.",
  aRight:
    "Un coin a une paire assortie des deux côtés : tiens-le devant à gauche. Le côté avec deux coins assortis est à droite.",
  jLeft:
    "Un côté est terminé : tiens-le à gauche. Devant, les deux autocollants assortis sont à gauche aussi.",
  rLeft:
    "Un côté a deux coins assortis : tiens-le à gauche. La seule paire est devant, et elle touche ce côté.",
  nLeft:
    "Chaque côté a une paire, toujours à gauche. Tiens n'importe quel côté devant.",
};

const SIDE = { front: "devant à droite", back: "derrière à droite" };

export const makeHandExplanations = (nameColours, colours) => ({
  handPrepare: ({ piece, side, right, isTurned }) =>
    `${isTurned ? `Tourne le cube entier pour que le côté ${colours[right]} soit à droite.` : `Le côté ${colours[right]} est déjà à droite.`} La place de la paire ${nameColours(piece)} est alors ${SIDE[side]}, et \`R\` et \`U\` suffisent. Bouge les deux pièces jusqu'à ce qu'elles soient faciles à insérer.`,
  handInsert: ({ piece, side, right, insert }) =>
    `Le côté ${colours[right]} est à droite. \`${insert}\` insère la paire ${nameColours(piece)}, ${SIDE[side]}.`,
  handEdges: ({ name }) => `${edgeHolds[name]} Fais \`${HAND_EDGES[name]}\`.`,
  handTop: ({ name }) => `${topHolds[name]} Fais \`${HAND_TOP[name]}\`.`,
  handLast: ({ name }) => `${lastHolds[name]} Fais \`${HAND_LAST[name]}\`.`,
});

const teach = (algorithm, title, text, notes) => ({
  title,
  text: [`\`${algorithm}\``, ...text],
  notes,
});

export const handLessons = {
  oneHand: {
    title: "Une main sur le cube",
    steps: {
      goal: {
        title: "Résoudre d'une seule main",
        text: [
          "Ici, une seule main fait tout : elle tient le cube et elle le tourne. Les cubeurs appellent ça One-Handed, ou OH. En compétition, c'est une épreuve à part.",
          "Il te faut seulement le niveau 2. Les étapes restent les mêmes, mais certains mouvements changent : tourner le côté gauche ou la tranche du milieu est difficile pour une seule main. Nous prenons donc des algorithmes avec surtout `R` et `U`.",
          "Tout est fait pour la main gauche. Le haut et le côté droit sont alors libres de tourner. La main droite est permise aussi, mais chaque mouvement est alors l'image dans un miroir.",
        ],
      },
      hold: {
        title: "Comment le tenir",
        text: [
          "Prends un vrai cube dans la main gauche, le blanc en bas. Mets le pouce sur le centre de devant, et le majeur sur le centre de derrière.",
          "L'index est libre pour le haut, et l'annulaire pour le côté droit. Le petit doigt aide à tenir le cube par en dessous.",
          "Ne serre pas fort. C'est plus facile avec un cube qui tourne légèrement. Au début, c'est bizarre pour tout le monde. Fais donc peu de résolutions par jour, et repose-toi entre elles. Arrête si ta main te fait mal.",
        ],
      },
      right: {
        title: "Deux doigts, deux mouvements",
        text: [
          "L'annulaire tourne le côté droit : il est derrière, sur le coin en bas à droite, et il le tire vers le bas. C'est `R`.",
          "L'index tourne le haut : il est derrière, sur le coin en haut à gauche, et il le tire vers toi. C'est `U'`.",
          "Essaie les deux lentement sur ton propre cube.",
        ],
        notes: ["L'annulaire.", "L'index."],
      },
      push: {
        title: "Dans l'autre sens",
        text: [
          "Pour `U`, l'index est sur le côté gauche, sur le coin du haut, derrière. Il pousse ce coin loin de toi.",
          "Maintenant, le doigt est déjà derrière. Il continue et tire le côté droit vers le haut : c'est `R'`. Un seul doigt fait donc les deux mouvements sans s'arrêter.",
        ],
        notes: ["L'index pousse.", "Le même doigt tire."],
      },
      double: {
        title: "Un demi-tour du haut",
        text: [
          "Pour `U2`, deux doigts tirent l'un après l'autre : d'abord l'index, puis le majeur. Les deux tirent dans le sens de `U'`, car un demi-tour arrive au même endroit dans les deux sens.",
          "Ton cube peut toucher la table pendant que tu changes de prise. C'est permis en compétition aussi.",
        ],
        notes: ["Un demi-tour."],
      },
      warmUp: {
        title: "Un échauffement en quatre mouvements",
        text: [
          "`R U R' U'`",
          "Prends un cube résolu, et fais ces quatre mouvements six fois. Il est alors résolu de nouveau.",
          "Va lentement, et sans l'autre main. Sur l'écran, tu apprends les mouvements, mais tes doigts n'apprennent que sur un vrai cube. Fais-le jusqu'à ce que ce soit facile, puis continue.",
        ],
        notes: [
          "Une fois.",
          "Deux fois.",
          "La moitié est faite.",
          "Quatre fois.",
          "Cinq fois.",
          "Six fois, et tout est résolu.",
        ],
      },
    },
  },

  handPairs: {
    title: "Les paires d'une seule main",
    steps: {
      goal: {
        title: "Quel côté va à droite ?",
        text: [
          "Fais la croix blanche comme toujours, en bas. Pour les paires, tu utilisais `R` et `F` jusqu'ici. Mais `F` est lent d'une seule main. Tiens bien le cube, et `R` et `U` suffisent pour chaque paire.",
          "Regarde l'arête en haut. Elle a une couleur sur le dessus et une sur le côté. La couleur du côté va à droite : tourne le cube entier jusqu'à ce que ce centre y soit.",
          "Ici, l'arête est devant, et l'orange est sur son côté. Le centre orange est déjà à droite, donc tu n'as pas besoin de tourner le cube.",
        ],
      },
      front: {
        title: "La place est devant",
        text: [
          "L'orange est sur le côté de l'arête, et le centre orange est à droite. La place de cette paire est devant à droite.",
          "Pour cette place, les trois mouvements commencent toujours par `R` et finissent par `R'`.",
        ],
        notes: [
          "Amène la paire devant.",
          "`R` ouvre la place, et `R'` la ferme, comme au niveau 2.",
        ],
      },
      back: {
        title: "La place est derrière",
        text: [
          "Maintenant, le vert est sur le côté de l'arête. Tourne donc le cube entier avec `y'`, et le centre vert est à droite.",
          "La place de la paire est maintenant derrière à droite. Pour cette place, c'est l'inverse : commence par `R'` et finis par `R`.",
          "Tu connais cela sous la forme `F' U F`. C'est pareil, seulement tenu autrement.",
        ],
        notes: [
          "Le cube entier tourne, et le vert va à droite.",
          "`R'` ouvre la place de derrière, et `R` la ferme.",
        ],
      },
      flipped: {
        title: "L'arête est dedans, mais retournée",
        text: [
          "Si l'arête n'est pas en haut, tu ne peux pas encore utiliser la règle. Ici, elle est à sa place, mais retournée. Sors-la d'abord.",
          "Maintenant elle est en haut, et le vert est sur son côté. Le vert va donc à droite.",
        ],
        notes: [
          "L'arête sort.",
          "Le vert va à droite.",
          "Les deux entrent, derrière.",
        ],
      },
      practice: {
        title: "Entraînement",
        text: [
          "Trouve l'arête en haut. Amène la couleur de son côté à droite, avec `y`, `y'` ou `y2`. Ensuite, utilise seulement `R` et `U`.",
          "Amène alors les deux pièces à un cas que tu connais, comme au niveau 2.",
        ],
      },
      mixed: {
        title: "Entraînement : les quatre paires",
        text: [
          "La croix est faite. Insère les quatre paires, avec `R`, `U` et le moins possible de rotations du cube entier.",
          "Tu vois deux arêtes en haut ? Prends celle qui a déjà la bonne couleur à droite. Le cube peut alors rester comme il est.",
        ],
      },
    },
  },

  handEdges: {
    title: "Les dernières arêtes sans la tranche du milieu",
    steps: {
      goal: {
        title: "Ce que tu peux garder",
        text: [
          "Le haut jaune et les derniers coins restent comme au niveau 2. Ces algorithmes n'ont que `R`, `U`, `F` et quelques autres, et une seule main peut les faire.",
          "Mais les quatre dernières arêtes utilisaient `M`, et pour la tranche du milieu, il te faut l'autre main. Voici les mêmes quatre cas sans elle. Ils sont un peu plus longs, mais seuls `R` et `U` tournent.",
          "Au début, ta main peut oublier des algorithmes que tu connais bien. C'est normal. Fais chacun lentement plusieurs fois, et il revient.",
        ],
      },
      frontToRight: teach(
        HAND_EDGES.frontToRight,
        "Trois arêtes : devant va à droite",
        [
          "Un côté est terminé : tiens-le derrière. La couleur de l'arête de devant va à droite.",
        ],
        [
          "Après `R`, d'abord `U'` puis `U`.",
          "Après `R`, d'abord `U` puis `U'`.",
          "La fin : `R' U' R2`.",
        ]
      ),
      frontToLeft: teach(
        HAND_EDGES.frontToLeft,
        "Trois arêtes : devant va à gauche",
        [
          "Le côté terminé est encore derrière, mais l'arête de devant va à gauche.",
          "C'est le dernier algorithme à l'envers. Il commence donc par `R2`.",
        ],
        [
          "Le début : `R2`.",
          "Après `R'`, toujours `U'`.",
          "Puis `U` une fois, et la fin.",
        ]
      ),
      opposite: teach(
        HAND_EDGES.opposite,
        "Quatre arêtes : côtés opposés",
        [
          "Aucun côté n'est terminé, et l'arête de devant va derrière.",
          "Tu fais deux fois les mêmes cinq mouvements, avec `U2` entre les deux.",
        ],
        ["Les cinq mouvements.", "Le haut : `U2`.", "Encore les mêmes cinq."]
      ),
      neighbours: teach(
        HAND_EDGES.neighbours,
        "Quatre arêtes : voisines",
        [
          "Aucun côté n'est terminé, et chaque arête va juste à côté. Tiens le cube pour que l'arête de devant aille à gauche.",
        ],
        [
          "Après `R'` et `R`, toujours `U'`.",
          "`R U R U'`",
          "`R' U R U`",
          "`R2 U' R'`",
          "Le haut tourne jusqu'à ce que tout corresponde.",
        ]
      ),
      practice: {
        title: "Entraînement",
        text: [
          "Un côté est terminé ? Tiens-le derrière, et regarde où va l'arête de devant. Sinon, regarde où elles vont toutes.",
        ],
      },
      mixed: {
        title: "Entraînement : cubes au hasard",
        text: ["Les coins sont faits. Termine le cube sans `M` !"],
      },
    },
  },

  handSolve: {
    title: "Une résolution entière d'une seule main",
    steps: {
      full: {
        title: "Résous d'une seule main",
        text: [
          "Voici un cube mélangé. Fais-le d'abord sur l'écran, puis sur ton vrai cube avec la main gauche.",
          "Prévois la croix blanche avant le premier mouvement. En compétition, tu peux te servir des deux mains pendant que tu observes le cube. À partir du premier mouvement, c'est une seule.",
          "Ce sera beaucoup plus long qu'avec les deux mains. C'est comme ça pour tout le monde. N'essaie pas d'être rapide : tourne lentement, et cherche la paire suivante en même temps.",
        ],
      },
    },
  },

  handMiddle: {
    title: "Le haut sans la tranche du milieu",
    steps: {
      trick: {
        title: "La tranche du milieu d'une seule main",
        text: [
          "Cette leçon et la suivante sont pour ceux qui connaissent le niveau 4. Sinon, garde tes deux étapes pour le haut jaune. Elles marchent toujours.",
          "Tourne les deux couches de droite ensemble, avec `r'`. Puis ramène seulement le côté droit, avec `R`. Ce qui reste est `M` : seule la tranche du milieu a bougé.",
          "Dans l'autre sens, `r R'` est la même chose que `M'`.",
        ],
        notes: ["Deux couches tournent.", "Une seule revient."],
      },
      edgesNear: teach(
        HAND_TOP.edgesNear,
        topCases.edgesNear.title,
        [
          topHolds.edgesNear,
          "Tu le connais du niveau 4. Seul `M` s'écrit maintenant avec deux mouvements.",
        ],
        ["`r U R' U'`", "`r' R`, c'est `M`.", "`U R U' R'`"]
      ),
      edgesOpposite: teach(
        HAND_TOP.edgesOpposite,
        topCases.edgesOpposite.title,
        [
          topHolds.edgesOpposite,
          "Ici, les deux mouvements du milieu font `M'`.",
        ],
        ["Les quatre mouvements.", "`r R'`, c'est `M'`.", "`U R U' r'`"]
      ),
      noEdges: teach(
        HAND_TOP.noEdges,
        topCases.noEdges.title,
        [topHolds.noEdges, "Deux demi-tours font `M2`."],
        [
          "`r U R' U'`",
          "`r2 R2`, c'est `M2`.",
          "`U R U' R'`",
          "La fin : `U'`, et `r R'` pour `M'`.",
        ]
      ),
      dotMiddle: teach(
        HAND_TOP.dotMiddle,
        topCases.dotMiddle.title,
        [
          topHolds.dotMiddle,
          "Dans la dernière partie, `R'` vient deux fois. Tu peux donc faire `R2` d'un coup.",
        ],
        [
          "`r' R`, c'est `M`, et puis `U`.",
          "Les quatre mouvements.",
          "`r R'` pour `M'`, et puis `R' F R F'`.",
        ]
      ),
      practice: {
        title: "Entraînement",
        text: [
          "Les quatre coins sont jaunes ? C'est alors l'un des trois premiers. Sinon, cherche deux coins jaunes derrière.",
        ],
      },
    },
  },

  handLeft: {
    title: "Le haut sans le côté gauche",
    steps: {
      pLeft: teach(
        HAND_TOP.pLeft,
        "P : devant jaune",
        [
          "Au niveau 4, cinq cas tournent le côté gauche. D'une seule main, il est sous ta paume. Voici donc d'autres algorithmes pour eux.",
          `Certains se tiennent maintenant autrement. ${topHolds.pLeft}`,
        ],
        [
          "Le côté droit s'ouvre.",
          "Quatre mouvements avec le haut et l'avant.",
          "Le côté droit se ferme.",
        ]
      ),
      smallRight: teach(
        HAND_TOP.smallRight,
        topCases.smallRight.title,
        [topHolds.smallRight, "Au milieu, `R' F R F'` vient deux fois."],
        ["Le début.", "`R' F R F'`", "Et encore.", "La fin : `U R`."]
      ),
      lightningLeft: teach(
        HAND_TOP.lightningLeft,
        "Éclair : le jaune regarde à gauche",
        [topHolds.lightningLeft],
        ["Le début.", "Quatre mouvements avec l'avant et le haut.", "La fin."]
      ),
      pBackLeft: teach(
        HAND_TOP.pBackLeft,
        "P : barre devant",
        [topHolds.pBackLeft, "C'est le dernier algorithme à l'envers."],
        [
          "Le début.",
          "Les quatre mouvements du milieu, à l'envers.",
          "La fin : `R F'`.",
        ]
      ),
      wLeft: teach(
        HAND_TOP.wLeft,
        "W : le jaune est face à toi",
        [topHolds.wLeft],
        [
          "Ça commence comme le Sune : `R U R'`.",
          "`U2`, et puis `F' U' F`.",
          "`U' R U' R'`",
        ]
      ),
      practice: {
        title: "Entraînement",
        text: [
          "Regarde d'abord la forme, puis les autocollants jaunes sur les côtés. Ils te disent comment tenir le cube.",
        ],
      },
      mixed: {
        title: "Entraînement : n'importe quel cas",
        text: [
          "N'importe lequel des 57 cas peut venir. Tous les autres restent comme au niveau 4. Si tu en oublies un, utilise tes deux étapes.",
        ],
      },
    },
  },

  handLast: {
    title: "Les dernières pièces d'une seule main",
    steps: {
      aBack: teach(
        HAND_LAST.aBack,
        "A : coins assortis derrière",
        [
          "Cette leçon est pour ceux qui connaissent le niveau 3. Cinq de ces algorithmes tournent le côté gauche ou l'arrière. En voici d'autres pour eux.",
          "Tiens le bon coin devant à gauche. `x` bascule le cube entier vers l'arrière, et ensuite il te faut seulement `R`, `U` et `D`.",
          "Ce sont les mouvements du niveau 3, seulement tenus autrement.",
        ],
        [
          "Bascule le cube : l'avant passe en haut.",
          "`R' U R' D2`",
          "`R U' R' D2`",
          "`R2`, et bascule-le en retour.",
        ]
      ),
      aRight: teach(
        HAND_LAST.aRight,
        "A : coins assortis à droite",
        [
          "Le bon coin est encore devant à gauche, mais les deux coins assortis sont à droite.",
          "C'est le dernier algorithme à l'envers.",
        ],
        [
          "Bascule le cube.",
          "`R2 D2`",
          "`R U R' D2`",
          "`R U' R`, et bascule-le en retour.",
        ]
      ),
      jLeft: teach(
        HAND_LAST.jLeft,
        "J : les deux à gauche",
        [
          "Au niveau 3, tu tiens le côté terminé à droite pour ce J. Tiens-le maintenant à gauche. Devant, les deux autocollants assortis sont à gauche aussi.",
          "Bascule le cube ici aussi. `r` tourne les deux couches de droite.",
        ],
        ["Bascule le cube.", "`R2 F R F'`", "`R U2 r' U`", "`r U2`, et retour."]
      ),
      rLeft: teach(
        HAND_LAST.rLeft,
        "R : la paire devant",
        [
          "Un côté a deux coins assortis. Au niveau 3, tu le tiens devant pour ce R. Tiens-le maintenant à gauche. La seule paire est devant, et elle touche ce côté.",
        ],
        ["`R U R' F'`", "`R U2 R' U2`", "`R' F R U`", "La fin : `R U2 R'`."]
      ),
      nLeft: teach(
        HAND_LAST.nLeft,
        "N : toutes les paires à gauche",
        [
          "Chaque côté a une paire, toujours à gauche. Tiens n'importe quel côté devant.",
          "Celui-ci est long, mais il est rare. Apprends-le en dernier. D'ici là, fais les coins et les arêtes l'un après l'autre.",
        ],
        [
          "`R' U R U'`",
          "`R' F' U' F`",
          "`R U R' F`",
          "`R' F' R`",
          "La fin : `U' R`.",
        ]
      ),
      practice: {
        title: "Entraînement",
        text: [
          "Trouve d'abord ce qui va ensemble : un côté terminé, une paire, ou deux coins assortis. Tiens ensuite le cube comme tu l'as appris ici.",
        ],
      },
      mixed: {
        title: "Entraînement : n'importe quel cas",
        text: [
          "N'importe lequel des 21 cas peut venir. Les autres restent comme au niveau 3, et les quatre avec seulement des arêtes viennent de ce niveau.",
        ],
      },
    },
  },
};

const pickTitles = (stageId, { steps }, names) =>
  Object.fromEntries(
    Object.keys(names)
      .filter((name) => steps[name])
      .map((name) => [`${stageId}/${name}`, steps[name].title])
  );

export const handCases = {
  ...pickTitles("handEdges", handLessons.handEdges, HAND_EDGES),
  ...pickTitles("handTop", handLessons.handMiddle, HAND_TOP),
  ...pickTitles("handTop", handLessons.handLeft, HAND_TOP),
  ...pickTitles("handLast", handLessons.handLast, HAND_LAST),
};

export const handGoals = {
  handEdges: "D'une seule main : termine le cube sans la tranche du milieu.",
  handTop:
    "D'une seule main : rends tout le haut jaune avec un seul algorithme.",
  handLast: "D'une seule main : termine le cube avec un seul algorithme.",
};
