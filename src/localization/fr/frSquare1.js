// The French words of the lessons about a Square-1, which belong to fr.js.
import { quiz as quizOfCube } from "./frQuestions.js";

const sayKind = ({ count, tapped }) => {
  if (!/[UD]/.test(tapped)) return "C'est une partie de l'étage du milieu.";
  return count === 3
    ? "C'est un coin : il est large et il a 3 autocollants."
    : "C'est une arête : elle est étroite et elle a 2 autocollants.";
};

export const square1Questions = {
  sq1Corner: {
    ask: "Touche un coin.",
    right: "Oui ! Un coin est large et il a 3 autocollants. Il y en a 8.",
    wrong: sayKind,
  },
  sq1Edge: {
    ask: "Touche une arête.",
    right: "Oui ! Une arête est étroite et elle a 2 autocollants. Il y en a 8.",
    wrong: sayKind,
  },
  sq1Turns: {
    ask: "Touche une pièce que `/` tourne.",
    right: "Oui ! `/` tourne tout ce qui est à droite de la coupe.",
    wrong:
      "Pas celle-là. Elle est à gauche de la coupe, et elle reste dans ta main.",
  },
  sq1Stays: {
    ask: "Touche une pièce qui reste à sa place avec `/`.",
    right: "Oui ! Tout ce qui est à gauche de la coupe reste dans ta main.",
    wrong: "Pas celle-là. Elle est à droite de la coupe, et `/` la retourne.",
  },
};

const IN_ROW = {
  1: "La rangée de coins en bas est encore courte, mais elle grandit avec les prochains mouvements.",
  2: "Maintenant, 2 coins sont côte à côte en bas.",
  3: "Maintenant, 3 coins sont côte à côte en bas.",
};

const BETWEEN = {
  0: "Les 2 coins du bas sont côte à côte. Tiens-les derrière, avec la coupe entre eux.",
  1: "Il y a 1 arête entre les 2 coins du bas. Tiens-les à droite, avec le premier coin devant, juste à côté de la coupe.",
  2: "Il y a 2 arêtes entre les 2 coins du bas. Tiens-les derrière, avec la coupe au milieu entre eux.",
  3: "Il y a 3 arêtes entre les 2 coins du bas. Tiens un coin devant, à droite de la coupe, et l'autre à gauche derrière.",
  4: "Il y a 4 arêtes entre les 2 coins du bas. Tiens un coin à gauche et un à droite.",
};

export const square1Explanations = {
  sq1FindThree: () =>
    "Nulle part il n'y a déjà 3 coins côte à côte. Tourne donc un peu les étages et fais `/`, jusqu'à ce que 3 coins se rejoignent.",
  sq1ThreeLeft: () =>
    "Ces 3 coins sont côte à côte en haut. Tourne-les à gauche de la coupe, là où `/` ne peut plus les atteindre.",
  sq1ThreeUp: () =>
    "Ces 3 coins sont côte à côte en bas. Tiens-les à droite, fais-les monter avec `/`, puis amène-les à gauche avec `(6,0)`.",
  sq1LongerRow: ({ count }) =>
    `Laisse l'étage du haut comme il est, et tourne seulement celui du bas avant \`/\`. ${IN_ROW[count]}`,
  sq1LastThree: () =>
    "Il y a 3 coins côte à côte en bas. Tiens-les à droite, et `/` les fait monter : une étoile !",
  sq1BetweenCorners: ({ count, moves }) =>
    `${BETWEEN[count]} Ensuite, le cube revient avec \`${moves}\`.`,
  sq1OneCornerUp: () =>
    "Seulement 1 coin blanc est en haut. Tiens 2 coins jaunes en haut à droite, et en bas à droite un coin blanc avec le coin jaune. Après `/`, 2 coins blancs sont en haut.",
  sq1AllCornersUp: () =>
    "Les 4 coins blancs sont en haut. Alors `/`, `(6,6)` et encore une fois `/` les font tous descendre.",
  sq1TwoCorners: () =>
    "2 coins blancs sont côte à côte en haut, et 2 coins jaunes en bas. Tiens les deux paires à droite, et `/` les échange. `(-1,0)` remet le cube bien droit.",
  sq1OtherCorners: () =>
    "Les coins blancs ne sont pas encore 2 et 2 côte à côte. Un `/` change cela. Le petit tour de l'étage du haut reste jusqu'à ce qu'ils soient tous en bas.",
  sq1TwoEdges: () =>
    "2 arêtes blanches sont face à face en haut, et 2 arêtes jaunes en bas. Tiens-les devant et derrière. Alors `(1,0)`, `/`, `(-1,-1)`, `/` et `(0,1)` les échangent.",
  sq1AcrossFirst: () =>
    "Ce n'est pas encore deux et deux. Fais quand même `(1,0) / (-1,-1) / (0,1)` : ça change les arêtes de devant et de derrière des deux étages. Après, il ne reste qu'une arête blanche en haut.",
  sq1TwoNeighbours: () =>
    "Deux arêtes blanches sont côte à côte en haut, et deux arêtes jaunes en bas. Tiens les blanches devant et à gauche, et les jaunes devant et à droite. `(1,0) / (3,0) / (-1,-1) / (-3,0) / (0,1)` les échange toutes.",
  sq1OneEdge: () =>
    "Tiens une arête blanche en haut à droite, et une arête jaune en bas devant. `(0,-1) / (1,-2) / (0,3)`, puis `/`, et la même chose à l'envers : elles ont changé de place.",
  sq1UpperCorners: ({ moves }) =>
    `En haut, les 2 coins de derrière forment une paire : ils ont la même couleur derrière. Les 2 de devant changent de place avec \`${moves}\`.`,
  sq1LowerCorners: ({ moves }) =>
    `En bas, les 2 coins de derrière forment une paire : ils ont la même couleur derrière. Les 2 de devant changent de place avec \`${moves}\`.`,
  sq1NoPair: ({ moves }) =>
    `Dans cet étage, il n'y a pas 2 voisins qui forment une paire. Fais une fois \`${moves}\` de n'importe quel côté, et il y en a une.`,
  sq1BothPairs: ({ moves }) =>
    `Les deux étages ont une paire. Tiens les deux paires derrière. Alors \`${moves}\` échange les deux coins de devant, en haut et en bas.`,
  sq1NoPairs: ({ moves }) =>
    `Aucun étage n'a de paire. Peu importe donc comment tu le tiens : \`${moves}\` amène tous les coins à leur place finale.`,
  sq1NoneOnTop: ({ moves }) =>
    `Il n'y a aucune paire en haut, et une paire en bas. Tiens la paire à gauche. Puis \`${moves}\` : seul l'étage du haut tourne.`,
  sq1NoneBelow: ({ moves }) =>
    `Il y a une paire en haut, et aucune en bas. Tiens la paire à gauche. Puis \`${moves}\` : seul l'étage du bas tourne.`,
  sq1PairsTwice: ({ moves }) =>
    `Un étage est fini, et l'autre n'a aucune paire. Il faut deux algorithmes. Fais \`${moves}\` de n'importe quel côté. Ensuite, les deux étages ont une paire, et les mêmes mouvements les finissent.`,
  sq1SwapOpposite: () =>
    "Les arêtes de devant et de derrière changent de place, en haut et en bas : `(1,0) / (5,-1) / (-5,1) / (5,0)`.",
  sq1ThreeEdges: () =>
    "Trois arêtes changent de place, en haut et en bas. Celles de gauche restent où elles sont : `(1,0) / (5,-1) / (-3,0) / (1,1) / (-3,0) / (5,0)`.",
  sq1SwapEdges: () =>
    "Les arêtes de devant et de droite changent de place, en haut et en bas : `(1,-3) / (0,3) / (-1,-1) / (1,-2) / (-1,3)`.",
  sq1LastPair: () =>
    "Il ne reste que 2 voisines en haut. Les cubeurs appellent cela la parité. Tiens-les devant et à droite, et suis le long algorithme.",
  sq1Match: () =>
    "Toutes les arêtes sont à côté de leurs coins. Tourne maintenant les étages, jusqu'à ce qu'ils aillent avec celui du milieu.",
  sq1FixMiddle: () =>
    "Seul l'étage du milieu n'est pas droit. Fais `/` et `(6,0)` trois fois.",
};

const quiz = {
  ...quizOfCube,
  text: [
    "Réponds en touchant le Square-1. Fais-le glisser pour regarder les autres côtés. Prends ton temps : une mauvaise réponse n'est pas grave.",
  ],
};

const SAME_END = "`/ (-4,1)` : il ne reste qu'une étape.";
const LAST_QUARTER = "`/ (3,0) /` : un cube !";

export const square1Lessons = {
  sq1Meet: {
    title: "Découvre le Square-1",
    steps: {
      shape: {
        title: "Un cube qui perd sa forme",
        text: [
          "Voici le Square-1. On dit « square one » (carré un). Il a un étage épais en haut, un mince au milieu, et un épais en bas.",
          "Après quelques mouvements, ce n'est plus un cube. Ça a l'air fou, mais c'est ce qui est amusant : tu retrouves d'abord la forme, et ensuite les couleurs.",
          "Il est plus facile qu'il n'en a l'air. Tu en as un vrai ? Prends-le en main et compare.",
        ],
      },
      corners: {
        title: "Les 8 coins",
        text: [
          "Maintenant, seuls les coins ont leurs couleurs. Il y en a 8, avec 3 autocollants chacun.",
          "Un coin est large : il prend autant de place que 2 arêtes.",
        ],
      },
      edges: {
        title: "Les 8 arêtes",
        text: [
          "Voici les arêtes. Il y en a 8 aussi, avec 2 autocollants chacune.",
          "Une arête est une pièce étroite. Les coins et les arêtes peuvent passer d'un étage à l'autre, et aussi échanger leurs places. C'est pour cela que la forme change.",
        ],
      },
      middle: {
        title: "L'étage du milieu",
        text: [
          "L'étage mince du milieu n'a que 2 moitiés. Il n'y a ni blanc ni jaune dessus.",
          "La moitié gauche reste toujours dans ta main. La moitié droite se retourne à chaque `/`, le mouvement le plus important.",
        ],
      },
      hold: {
        title: "Comment le tenir",
        text: [
          "Tiens-le avec le jaune en haut. Regarde ensuite l'étage du milieu de face : il y a une petite partie et une grande. La petite va à gauche.",
          "Ici, le rouge est devant, le vert à droite et le bleu à gauche.",
          "Bonne nouvelle : à partir de maintenant, tu ne tournes plus jamais le puzzle entier dans ta main. Seuls les étages tournent.",
          "Sur le tien, les couleurs sont ailleurs ? Ça ne change rien : mets le blanc en bas, et compare les couleurs des pièces entre elles.",
        ],
      },
      picture: {
        title: "Les deux étages d'un coup d'œil",
        text: [
          "Personne ne peut voir le haut et le bas en même temps. À partir de maintenant, il y a donc une image à plat à côté du puzzle.",
          "La jaune est l'étage du haut, vu d'en haut. La blanche est l'étage du bas, comme tu le vois quand tu bascules le puzzle vers l'arrière. La petite barre montre l'étage du milieu, toujours du côté de devant.",
          "La ligne en pointillé est la coupe, de devant à derrière. Tout ce qui est à sa droite tourne avec `/`.",
        ],
      },
      quiz,
    },
  },
  sq1Moves: {
    title: "Lis les mouvements",
    steps: {
      slash: {
        title: "Le slash",
        text: [
          "`/` retourne la moitié droite, avec ses trois étages. Ce qui était en haut est maintenant en bas, et ce qui était en bas est en haut.",
          "C'est toujours un demi-tour, donc le sens ne compte pas. On dit « slash », comme le signe.",
        ],
        notes: [
          "`/` : la moitié droite se retourne. La forme a disparu !",
          "Encore une fois `/`, et elle est de retour.",
        ],
      },
      top: {
        title: "Tourne l'étage du haut",
        text: [
          "Les étages tournent avec des nombres. Ils sont entre parenthèses, et le premier est pour l'étage du haut.",
          "Un tour complet, c'est 12. Donc 3 est un quart de tour, et 6 un demi-tour.",
          "Regarde l'étage d'en haut : sans signe, il tourne dans le sens des aiguilles d'une montre. Avec un moins, il tourne dans l'autre sens.",
        ],
        notes: [
          "`(3,0)` : un quart de tour. Le devant va à gauche.",
          "`(-3,0)` : retour en arrière.",
        ],
      },
      bottom: {
        title: "Tourne l'étage du bas",
        text: [
          "Le deuxième nombre est pour l'étage du bas.",
          "Ici aussi, c'est le sens des aiguilles d'une montre pour qui le regarde bien en face, donc d'en dessous. De ta place, le devant va à droite.",
          "Retiens-le par le devant : un nombre sans signe l'emmène à gauche en haut, et à droite en bas.",
        ],
        notes: [
          "`(0,3)` : un quart de tour. Le devant va à droite.",
          "`(0,-3)` : retour en arrière.",
        ],
      },
      sizes: {
        title: "Combien vaut 1 ?",
        text: [
          "1, c'est la largeur d'une arête, et 2, la largeur d'un coin. Une arête et un coin ensemble font 3, un quart de tour.",
          "Tu n'as pas besoin de beaucoup compter : tourne jusqu'à ce que les pièces soient où tu les veux, et que la coupe soit libre.",
        ],
        notes: [
          "`(1,0)` : 1 arête plus loin.",
          "`(2,0)` : 1 coin plus loin. Ensemble, c'est un quart de tour.",
          "`(-3,0)` : retour en arrière.",
        ],
      },
      both: {
        title: "Les deux étages",
        text: [
          "Avec deux nombres, les deux étages tournent avant le prochain `/`. Tourne-les l'un après l'autre, dans l'ordre que tu veux.",
        ],
        notes: [
          "`(3,-3)` : celui du haut dans le sens des aiguilles d'une montre, celui du bas dans l'autre sens.",
          "`(-3,3)` : les deux en arrière.",
        ],
      },
      blocked: {
        title: "Un coin gêne",
        text: [
          "`/` ne marche que si aucun coin n'est posé en travers de la coupe, ni devant ni derrière, ni en haut ni en bas.",
          "Sur un vrai, tu le sens : il ne bouge pas. Ne force jamais, tourne un étage un peu plus loin.",
        ],
        notes: [
          "`(2,0)` : regarde devant. Un coin est en travers de la coupe, donc `/` est bloqué.",
          "`(1,0)` : 1 plus loin, et la coupe est libre.",
          "`/` marche de nouveau.",
          "`/` et `(-3,0)` : retour en arrière.",
        ],
      },
      quiz,
      practice: {
        title: "Tes premiers mouvements",
        text: [
          "Ce Square-1 est à 1 ou 2 mouvements de la fin. Quel étage ne va pas ? La forme a disparu ? Alors il lui faut `/` au début ou à la fin.",
          "Glisse le doigt sur un étage, fais glisser avec la souris, ou utilise les touches. Pour `/`, glisse vers le haut ou vers le bas sur le côté droit.",
          "Un étage tourne toujours jusqu'au prochain endroit où `/` marche. Un quart de tour peut donc demander 2 glissements.",
        ],
      },
    },
  },
  sq1Star: {
    title: "1. L'étoile",
    steps: {
      goal: {
        title: "Le but",
        text: [
          "Oublie les couleurs pour l'instant : seule la forme compte.",
          "On amène 6 coins dans l'étage du haut. Ils le remplissent complètement, et ça ressemble à une étoile. Les 8 arêtes sont alors toutes en bas, avec les 2 derniers coins.",
          "Pourquoi une étoile ? De chaque étoile, le chemin vers le cube est court, et il n'y a que 5 chemins différents. Une forme folle devient donc facile.",
        ],
      },
      three: {
        title: "3 coins à la suite",
        text: [
          "Cherche 3 coins côte à côte, sans arête entre eux. Regarde en haut et en bas. La plupart du temps, il y en a.",
          "Ils sont en haut ? Tourne l'étage du haut, jusqu'à ce qu'ils soient à gauche de la coupe. Là, `/` ne peut plus les atteindre.",
          "Il n'y en a pas ? Tourne un peu les étages et fais `/`, jusqu'à ce que 3 coins se rejoignent.",
        ],
        notes: [
          "`(2,0)` : les 3 coins sont maintenant à gauche de la coupe, à l'abri.",
        ],
      },
      below: {
        title: "Ils sont en bas ?",
        text: [
          "Les 3 coins sont dans l'étage du bas ? Tiens-les à droite de la coupe, et fais-les monter avec `/`.",
          "Ensuite, un demi-tour de l'étage du haut les amène à gauche.",
        ],
        notes: [
          "`/` : 3 coins montent, à droite.",
          "`(6,0)` : maintenant, ils sont à gauche, à l'abri.",
        ],
      },
      last: {
        title: "Les trois derniers",
        text: [
          "En haut, 3 coins sont maintenant à gauche. À partir de là, ne tourne plus l'étage du haut.",
          "En bas aussi, 3 coins sont côte à côte ? Tourne l'étage du bas jusqu'à ce qu'ils soient à droite de la coupe. Alors `/` les fait monter.",
        ],
        notes: [
          "`(0,-4)` : les 3 coins sont à droite.",
          "`/` : 6 coins sont en haut. Une étoile !",
        ],
      },
      longer: {
        title: "Allonge la rangée",
        text: [
          "En bas, il n'y a pas encore 3 coins côte à côte ? Alors tourne seulement l'étage du bas et fais `/`, encore et encore. Chaque fois, la rangée s'allonge.",
          "Ce qui est en haut à droite descend avec `/` : de derrière à devant, et de devant à derrière. Tiens donc un coin en bas à gauche de la coupe, là où un autre arrive à côté de lui.",
          "Ça ne marche pas tout de suite ? Pas grave : les 3 coins en haut à gauche restent, alors continue.",
        ],
        notes: [
          "`(0,1)` et `/` : 2 coins sont côte à côte en bas.",
          "`(0,-4)` et `/` : maintenant, il y en a 3.",
          "`(0,-4)` et `/` : les trois derniers montent. Une étoile !",
        ],
      },
      practice: {
        title: "Entraînement : jusqu'à 3 slashs",
        text: [
          "En haut, 3 coins sont déjà à gauche. Tourne donc seulement l'étage du bas et fais `/`.",
          "3 coins côte à côte en bas ? Tiens-les à droite : `/` finit l'étoile. Sinon, allonge d'abord la rangée.",
        ],
      },
      mixed: {
        title: "Entraînement : n'importe quelle forme",
        text: [
          "Maintenant, il est vraiment mélangé. D'abord 3 coins à la suite en haut à gauche, puis les 3 autres depuis le bas.",
        ],
      },
    },
  },
  sq1Shape: {
    title: "2. La forme d'un cube",
    steps: {
      goal: {
        title: "Le but",
        text: [
          "Les deux étages sont de nouveau carrés, et c'est un cube. Les couleurs sont encore mélangées, et c'est normal.",
          "Depuis l'étoile, il n'y a que 5 cas. L'étage du bas te dit lequel c'est.",
        ],
      },
      count: {
        title: "Compte les arêtes",
        text: [
          "Regarde l'étage du bas : il y reste 2 coins, entre 8 arêtes.",
          "Compte les arêtes entre ces 2 coins, par le chemin le plus court : 0, 1, 2, 3 ou 4. Ici, il y en a 2.",
          "Chaque nombre a son petit algorithme : des mouvements qui font toujours la même chose. Tu n'as pas besoin de les savoir par cœur. Reviens ici, ou imprime l'aide-mémoire.",
        ],
      },
      two: {
        title: "2 arêtes entre eux",
        text: [
          "Tiens les deux coins derrière, avec la coupe au milieu entre eux. L'étage du haut doit seulement laisser la coupe libre.",
          "Puis fais `/ (4,2) / (-4,1) / (3,0) /`.",
        ],
        notes: [
          "`(0,3)` : les deux coins sont derrière.",
          "`/ (4,2)` : la première étape.",
          SAME_END,
          LAST_QUARTER,
        ],
      },
      four: {
        title: "4 arêtes entre eux",
        text: [
          "Les coins sont face à face. Tiens-en un à gauche et un à droite, avec 4 arêtes devant.",
          "Puis fais `/ (2,2) / (-1,0) / (-3,-3) /`.",
        ],
        notes: [
          "`(0,-3)` : un coin est à gauche et un à droite.",
          "`/ (2,2)` : les deux étages tournent de 2.",
          "`/ (-1,0)` : seulement celui du haut, 1 en arrière.",
          "`/ (-3,-3) /` : un cube !",
        ],
      },
      none: {
        title: "Aucune arête entre eux",
        text: [
          "Les 2 coins sont côte à côte. Tiens-les derrière, avec la coupe entre eux.",
          "Puis fais `/ (4,2) / (-1,-2) / (-3,-3) /`.",
        ],
        notes: [
          "`(0,3)` : les 2 coins sont derrière, et la coupe est entre eux.",
          "`/ (4,2)` : ça commence comme avec 2 arêtes.",
          "`/ (-1,-2)` : un peu en arrière.",
          "`/ (-3,-3) /` : ça finit comme avec 4 arêtes. Un cube !",
        ],
      },
      one: {
        title: "1 arête entre eux",
        text: [
          "Tiens les deux coins sur la moitié droite : le premier devant, juste à côté de la coupe, puis l'arête, puis l'autre coin.",
          "Puis fais `/ (0,2) / (0,3) / (4,0) / (-4,1) / (3,0) /`. La fin est celle que tu connais avec 2 arêtes.",
        ],
        notes: [
          "`(0,-3)` : le premier coin est devant, à droite de la coupe.",
          "`/ (0,2)` : seul l'étage du bas tourne.",
          "`/ (0,3)` : encore l'étage du bas.",
          "`/ (4,0)` : maintenant celui du haut.",
          SAME_END,
          LAST_QUARTER,
        ],
      },
      three: {
        title: "3 arêtes entre eux",
        text: [
          "Tiens encore un coin devant, juste à droite de la coupe. Cette fois, l'autre est à gauche derrière, avec 3 arêtes entre eux.",
          "Puis fais `/ (0,2) / (0,-3) / (4,0) / (-4,1) / (3,0) /`. Un seul signe est différent du cas avec 1 arête.",
        ],
        notes: [
          "`(0,3)` : un coin est devant, à droite de la coupe.",
          "`/ (0,2)` : seul l'étage du bas tourne.",
          "`/ (0,-3)` : voici le moins.",
          "`/ (4,0)` : maintenant celui du haut.",
          SAME_END,
          LAST_QUARTER,
        ],
      },
      practice: {
        title: "Entraînement : de l'étoile au cube",
        text: [
          "Compte les arêtes entre les 2 coins du bas. Tiens-les ensuite comme il faut, et fais les mouvements.",
          "0 : `/ (4,2) / (-1,-2) / (-3,-3) /`. 2 : `/ (4,2) / (-4,1) / (3,0) /`. 4 : `/ (2,2) / (-1,0) / (-3,-3) /`.",
          "1 : `/ (0,2) / (0,3) / (4,0) / (-4,1) / (3,0) /`. 3 : `/ (0,2) / (0,-3) / (4,0) / (-4,1) / (3,0) /`.",
        ],
      },
      mixed: {
        title: "Entraînement : avec d'autres couleurs",
        text: [
          "L'étoile est faite, et chaque fois un autre des 5 cas t'attend en bas. Les couleurs sont mélangées aussi, mais ne les regarde pas.",
        ],
      },
    },
  },
  sq1Corners: {
    title: "3. Les coins blancs en bas",
    steps: {
      goal: {
        title: "Le but",
        text: [
          "C'est un cube maintenant, et à partir d'ici il le reste. Il n'y a plus que les couleurs.",
          "D'abord, les 4 coins blancs vont en bas. Alors tous les coins jaunes sont en haut. Lequel va où ne compte pas encore.",
        ],
      },
      small: {
        title: "Le petit tour",
        text: [
          "Sur un cube bien droit, `/` détruit de nouveau la forme. Une petite astuce aide : tourne d'abord l'étage du haut de 1.",
          "Maintenant, `/` échange des blocs entiers, et le cube reste un cube. Ensuite, tu peux aussi tourner les étages par quarts de tour.",
          "Tout à la fin, `(-1,0)` le remet bien droit.",
        ],
        notes: [
          "`(1,0)` : le petit tour.",
          "`/` : 2 coins descendent et 2 montent. C'est toujours un cube !",
          "`/` : retour en arrière.",
          "`(-1,0)` : bien droit de nouveau.",
        ],
      },
      two: {
        title: "2 et 2 côte à côte",
        text: [
          "2 coins blancs sont côte à côte en haut, et 2 coins jaunes côte à côte en bas. C'est le meilleur cas.",
          "Tourne les deux paires vers la moitié droite. Puis le petit tour, `/`, et bien droit de nouveau.",
        ],
        notes: [
          "`(3,0)` : les 2 blancs sont en haut à droite. En bas, les 2 jaunes y sont déjà.",
          "`(1,0)` : le petit tour.",
          "`/` : ils changent de place.",
          "`(-1,0)` : bien droit de nouveau. Tous les coins blancs sont en bas !",
        ],
      },
      one: {
        title: "Seulement 1 est en haut",
        text: [
          "Fais-en 2 et 2. Tiens 2 coins jaunes en haut à droite, et en bas à droite le coin jaune avec un coin blanc. `/` échange aussi le devant et l'arrière : le coin blanc du haut est devant ? Alors celui du bas doit être derrière, et inversement.",
          "3 blancs sont en haut ? C'est pareil à l'envers : 2 blancs en haut à droite, et en bas à droite le blanc avec un jaune. Regarde alors les 2 jaunes : l'un devant, l'autre derrière.",
        ],
        notes: [
          "`(1,0)` : le petit tour, et tout est déjà à sa place.",
          "`/` : maintenant, 2 blancs sont côte à côte en haut.",
          "`(3,0)` : ils vont dans la moitié droite.",
          "`/` : ils changent de place avec les 2 jaunes.",
          "`(-1,0)` : bien droit de nouveau.",
        ],
      },
      across: {
        title: "Face à face",
        text: [
          "2 coins blancs sont en haut, mais dans l'un des étages les 2 sont face à face. Alors commence simplement : un `/`, et regarde de nouveau.",
          "Il ne faut jamais plus de 3 slashs. Le petit tour reste tout le temps.",
        ],
        notes: [
          "`(1,0)` : le petit tour.",
          "`/` : maintenant, 3 blancs sont en haut. Tu connais ce cas.",
          "`(0,-3)` et `/` : 2 et 2 côte à côte.",
          "`(6,3)` et `/` : les 2 paires changent de place.",
          "`(-1,0)` : bien droit de nouveau.",
        ],
      },
      four: {
        title: "Les 4 sont en haut",
        text: [
          "Alors ils descendent en 2 paires. Entre les deux, les deux étages font un demi-tour.",
        ],
        notes: [
          "`(1,0)` : le petit tour.",
          "`/ (6,6) /` : d'abord 2 descendent, puis les 2 autres.",
          "`(-1,0)` : bien droit de nouveau.",
        ],
      },
      practice: {
        title: "Entraînement",
        text: [
          "Combien de coins blancs sont en haut ? Cherche 2 blancs côte à côte en haut, et 2 jaunes côte à côte en bas. Tiens-les à droite.",
          "Puis `(1,0)`, `/` et `(-1,0)`. Avec 1, 3 ou 4, il faut un `/` de plus.",
        ],
      },
      mixed: {
        title: "Entraînement : avec les arêtes mélangées",
        text: [
          "Les arêtes sont mélangées aussi. Elles sont grises, alors regarde seulement les coins.",
        ],
      },
    },
  },
  sq1Edges: {
    title: "4. Les arêtes blanches en bas",
    steps: {
      goal: {
        title: "Le but",
        text: [
          "Maintenant, les arêtes blanches descendent aussi. Alors tout le haut est jaune, et tout le bas est blanc.",
          "Les couleurs des côtés ne vont pas encore. Elles viennent ensuite.",
        ],
      },
      two: {
        title: "2 face à face",
        text: [
          "2 arêtes blanches sont face à face en haut, et 2 arêtes jaunes en bas. Tiens-les devant et derrière, dans les deux étages.",
          "Puis fais `(1,0) / (-1,-1) / (0,1)`.",
        ],
        notes: [
          "`(3,0)` : les 2 arêtes blanches sont devant et derrière.",
          "`(1,0)` et `/` : le petit tour, et le premier slash.",
          "`(-1,-1)` et `/` : les deux étages 1 en arrière.",
          "`(0,1)` : bien droit de nouveau. 2 arêtes sont en bas !",
        ],
      },
      one: {
        title: "1 arête à la fois",
        text: [
          "Dans tous les autres cas, on échange 1 arête avec 1 arête. Tiens une blanche en haut à droite, et une jaune en bas devant.",
          "Puis fais `(0,-1) / (1,-2) / (0,3)`, `/`, et les trois mêmes tours à l'envers : `(0,-3) / (-1,2) / (0,1)`.",
          "D'autres arêtes blanches sont en haut ? Recommence pour chacune.",
        ],
        notes: [
          "`(0,-1) / (1,-2) / (0,3)` : l'aller.",
          "`/` : le slash du milieu.",
          "`(0,-3) / (-1,2) / (0,1)` : et tout le retour. L'arête est en bas !",
        ],
      },
      practice: {
        title: "Entraînement",
        text: [
          "2 face à face, en haut et en bas ? Devant et derrière : `(1,0) / (-1,-1) / (0,1)`.",
          "Sinon, blanche en haut à droite, jaune en bas devant : `(0,-1) / (1,-2) / (0,3)`, `/`, `(0,-3) / (-1,2) / (0,1)`.",
        ],
      },
      mixed: {
        title: "Entraînement : jusqu'à 4 arêtes",
        text: [
          "Regarde d'abord : y a-t-il 2 blanches face à face en haut, et 2 jaunes en bas ? Ça économise beaucoup de mouvements.",
        ],
      },
    },
  },
  sq1Places: {
    title: "5. Les coins à leur place finale",
    steps: {
      goal: {
        title: "Le but",
        text: [
          "Maintenant, les couleurs des côtés comptent. Dans chaque étage, les coins vont à leur place finale.",
          "Tu vois qu'ils sont bons quand tous les voisins ont la même couleur sur le côté entre eux. Les côtés des arêtes sont gris, car elles viennent plus tard.",
        ],
      },
      look: {
        title: "Cherche une paire",
        text: [
          "2 coins côte à côte forment une paire s'ils ont la même couleur sur le côté qu'ils partagent. Ici, ce sont les 2 de derrière : tous les deux y sont orange.",
          "Regarde les 4 côtés de l'étage. Il y a 4 paires ? Alors c'est fini. Sinon, il y en a 1, ou aucune.",
          "Tourne l'étage, jusqu'à ce que la paire soit derrière.",
        ],
      },
      top: {
        title: "Les 2 de devant, en haut",
        text: [
          "La paire du haut est derrière. Alors les 2 coins de devant changent de place.",
          "Fais `/ (3,-3) / (3,0) / (-3,0) / (0,3) / (-3,0) / (3,0)`. Ce ne sont que des quarts de tour, alors va lentement et c'est facile.",
        ],
        notes: [
          "`/ (3,-3) /` : les deux étages tournent, en sens inverse.",
          "`(3,0) / (-3,0) /` : l'étage du haut, aller et retour.",
          "`(0,3) / (-3,0) /` : celui du bas, puis celui du haut.",
          "`(3,0)` : le dernier quart de tour. Les 4 coins sont bons !",
        ],
      },
      bottom: {
        title: "Les 2 de devant, en bas",
        text: [
          "La même chose pour l'étage du bas : la paire du bas est derrière.",
          "Fais `/ (3,-3) / (0,-3) / (0,3) / (-3,0) / (0,3) / (0,-3)`. Ça commence pareil, puis les étages ont échangé leurs rôles.",
        ],
        notes: [
          "`/ (3,-3) /` : comme avant.",
          "`(0,-3) / (0,3) /` : l'étage du bas, aller et retour.",
          "`(-3,0) / (0,3) /` : celui du haut, puis celui du bas.",
          "`(0,-3)` : le dernier quart de tour.",
        ],
      },
      none: {
        title: "Aucune paire ?",
        text: [
          "Alors fais les mouvements une fois, de n'importe quel côté. Ensuite, il y a une paire.",
          "Tourne-la vers l'arrière, et refais les mêmes mouvements.",
        ],
        notes: [
          "`/ (3,-3) / (3,0) / (-3,0) / (0,3) / (-3,0) / (3,0)` : maintenant, il y a une paire, ici devant.",
          "`(6,0)` : elle va derrière.",
          "`/ (3,-3) / (3,0) / (-3,0) / (0,3) / (-3,0) / (3,0)` : et encore une fois. Les 4 sont bons !",
        ],
      },
      practice: {
        title: "Entraînement",
        text: [
          "Quel étage n'a qu'une paire ? Tourne la paire vers l'arrière.",
          "En haut : `/ (3,-3) / (3,0) / (-3,0) / (0,3) / (-3,0) / (3,0)`. En bas : `/ (3,-3) / (0,-3) / (0,3) / (-3,0) / (0,3) / (0,-3)`.",
        ],
      },
      mixed: {
        title: "Entraînement : les deux étages",
        text: [
          "D'abord l'étage du haut, puis celui du bas. Aucune paire ? Fais les mouvements une fois, et regarde de nouveau.",
        ],
      },
    },
  },
  sq1Sides: {
    title: "6. Les arêtes à leur place finale",
    steps: {
      goal: {
        title: "Le but",
        text: [
          "Il ne reste que les arêtes. Chacune va entre les 2 coins qui ont sa couleur. Alors les étages sont résolus.",
        ],
      },
      look: {
        title: "Ce qui change de place",
        text: [
          "On utilise des mouvements qui échangent 2 paires d'arêtes à la fois : en haut celle de devant avec celle de droite, et en bas aussi.",
          "Ici, ce sont justement celles-là qui sont mal placées. Tourne donc d'abord chaque étage, jusqu'à ce que 2 voisines que tu veux échanger soient devant et à droite.",
        ],
      },
      swap: {
        title: "Échange devant et à droite",
        text: [
          "Fais `(1,-3) / (0,3) / (-1,-1) / (1,-2) / (-1,3)`.",
          "Les coins s'en vont et reviennent. À la fin, seules ces arêtes ont changé de place.",
        ],
        notes: [
          "`(1,-3)` et `/` : le petit tour en haut, un quart de tour en bas.",
          "`(0,3)` et `/` : l'étage du bas revient.",
          "`(-1,-1)` et `/` : les deux étages 1 en arrière.",
          "`(1,-2)` et `/` : 1 en haut, 2 en arrière en bas.",
          "`(-1,3)` : bien droit de nouveau. Résolu !",
        ],
      },
      again: {
        title: "Un étage est fini ?",
        text: [
          "Les mouvements changent toujours les deux étages. Comment résoudre alors seulement celui du haut ? Fais-les deux fois, et entre les deux ne touche pas à celui du bas.",
          "En bas, les 2 mêmes arêtes changent de place, puis reviennent. En haut, tu amènes une autre paire devant et à droite.",
          "Voici donc le plan : finis d'abord l'étage du bas, et ensuite celui du haut.",
        ],
        notes: [
          "`(1,-3) / (0,3) / (-1,-1) / (1,-2) / (-1,3)` : maintenant, 2 arêtes du bas sont mal placées. C'est normal.",
          "`(3,0)` : seul l'étage du haut tourne.",
          "`(1,-3) / (0,3) / (-1,-1) / (1,-2) / (-1,3)` : en bas, tout est de nouveau bon, et en haut aussi !",
        ],
      },
      last: {
        title: "Seulement 2 sont mal placées",
        text: [
          "Tout est bon, et seulement 2 voisines en haut sont échangées. Sur un cube normal, c'est impossible. Les cubeurs appellent cela la parité, et elle arrive environ une fois sur deux.",
          "Tiens les 2 arêtes devant et à droite. Cet algorithme est long, et personne n'attend que tu le saches par cœur. Suis-le ici, ou sur l'aide-mémoire.",
          "C'est une autre image, comme 2 arêtes face à face ? Alors échange comme avant, jusqu'à ce qu'il ne reste que 2 voisines en haut.",
        ],
        notes: [
          "`/ (-3,0) /` : ça commence par un quart de tour en haut.",
          "`(0,3) / (0,-3) /` : l'étage du bas, aller et retour.",
          "`(0,3) / (2,0) /` : maintenant, la forme disparaît. C'est normal.",
          "`(0,2) / (-2,0) /` : 2 en bas, 2 en arrière en haut.",
          "`(4,0) / (0,-2) /` : 4 en haut, 2 en arrière en bas.",
          "`(0,2) / (-1,4) /` : la forme revient.",
          "`(0,-3) / (0,3)` : les derniers quarts de tour. Les deux arêtes sont bonnes !",
        ],
      },
      match: {
        title: "Tourne les étages comme il faut",
        text: [
          "Toutes les arêtes sont à côté de leurs coins. Tourne maintenant seulement les étages, jusqu'à ce qu'ils aillent avec la moitié gauche de l'étage du milieu. Cette moitié ne bouge jamais.",
        ],
        notes: [
          "`(3,0)` : l'étage du haut est bon.",
          "`(0,-3)` : celui du bas aussi.",
        ],
      },
      practice: {
        title: "Entraînement",
        text: [
          "Quelles 2 voisines sont mal placées ? Amène-les devant et à droite, en haut et en bas. Puis `(1,-3) / (0,3) / (-1,-1) / (1,-2) / (-1,3)`.",
          "Seulement 2 en haut sont mal placées ? Alors c'est le long algorithme. « Montre-moi » le joue pour toi.",
        ],
      },
      mixed: {
        title: "Entraînement : toutes les arêtes",
        text: [
          "D'abord l'étage du bas, puis celui du haut. Il faut au plus 4 échanges, et peut-être le long algorithme à la fin. Ensuite, tourne les étages comme il faut.",
        ],
      },
    },
  },
  sq1Middle: {
    title: "7. L'étage du milieu",
    steps: {
      goal: {
        title: "Pas encore droit ?",
        text: [
          "Les deux étages sont résolus, mais parfois la moitié droite de l'étage du milieu est à l'envers. Il n'est alors pas droit, comme tu le vois ici.",
          "Ça arrive environ une fois sur deux. Il est droit sur le tien ? Alors tu as fini !",
        ],
      },
      fix: {
        title: "Trois fois la même chose",
        text: [
          "C'est l'algorithme le plus facile de tous : `/` et `(6,0)`, trois fois. Tout s'en va et revient, et le milieu est droit.",
        ],
        notes: [
          "`/ (6,0)` : la première fois.",
          "`/ (6,0)` : la deuxième fois.",
          "`/ (6,0)` : la troisième fois. Résolu !",
        ],
      },
      practice: {
        title: "Entraînement",
        text: ["Remets le milieu bien droit : `/ (6,0) / (6,0) / (6,0)`."],
      },
    },
  },
  sq1Solve: {
    title: "Ta première résolution complète",
    steps: {
      full: {
        title: "Résous un Square-1 entier",
        text: [
          "L'étoile, la forme d'un cube, les coins et les arêtes blancs en bas, les coins et les arêtes à leur place finale, le milieu. Tu connais tout !",
          "Prends ton temps. La liste montre où tu en es.",
        ],
      },
    },
  },
  sq1Colours: {
    title: "Arêtes blanches : deux voisines à la fois",
    steps: {
      goal: {
        title: "Moins de mouvements, pas à pas",
        text: [
          "Tu sais résoudre un Square-1. Maintenant, on va plus vite ! L'étoile, la forme et les coins blancs restent comme ils sont. Ensuite, tu apprends à regarder les deux étages à la fois.",
          "D'abord les arêtes blanches. Jusqu'ici, deux voisines demandaient deux fois les longs mouvements. Avec un nouvel algorithme, les deux descendent ensemble.",
          "Les cubeurs appellent cette partie EO, pour « edge orientation » (orientation des arêtes) : chaque arête va dans l'étage de sa couleur, blanc ou jaune.",
        ],
      },
      neighbours: {
        title: "Deux côte à côte",
        text: [
          "Deux arêtes blanches sont côte à côte en haut, et deux arêtes jaunes en bas. Tiens les blanches devant et à gauche, et les jaunes devant et à droite.",
          "Puis fais `(1,0) / (3,0) / (-1,-1) / (-3,0) / (0,1)`.",
          "Tu en connais la plus grande partie : c'est `(1,0) / (-1,-1) / (0,1)`, avec `(3,0)` avant le milieu et `(-3,0)` après.",
        ],
        notes: [
          "`(1,0)` et `/` : le petit tour, comme toujours.",
          "`(3,0)` et `/` : un quart de tour en haut. C'est ça qui est nouveau.",
          "`(-1,-1)` et `/` : les deux étages, un en arrière.",
          "`(-3,0)` et `/` : le quart de tour revient.",
          "`(0,1)` : bien droit de nouveau. Deux arêtes sont en bas !",
        ],
      },
      others: {
        title: "Tout le reste : d'abord face à face",
        text: [
          "Ici, trois arêtes blanches sont en haut. Ou bien il y en a deux, face à face dans un étage et voisines dans l'autre.",
          "Alors tiens devant et derrière deux arêtes qui sont face à face, et fais d'abord `(1,0) / (-1,-1) / (0,1)`. Ensuite, il n'en reste qu'une pour les mouvements que tu connais.",
          "Les quatre sont en haut ? Alors fais deux fois les mouvements courts.",
        ],
        notes: [
          "`(1,0) / (-1,-1) / (0,1)` : deux des trois sont en bas.",
          "`(0,3)` : la dernière blanche est à droite, et une jaune en bas devant.",
          "`(0,-1) / (1,-2) / (0,3) / (0,-3) / (-1,2) / (0,1)` : la dernière est en bas aussi !",
        ],
      },
      practice: {
        title: "Entraînement : voisines ou non ?",
        text: [
          "Voisines dans les deux étages : les blanches devant et à gauche, les jaunes en bas devant et à droite. Puis `(1,0) / (3,0) / (-1,-1) / (-3,0) / (0,1)`.",
          "Face à face : `(1,0) / (-1,-1) / (0,1)`. Une seule : `(0,-1) / (1,-2) / (0,3) / (0,-3) / (-1,2) / (0,1)`.",
        ],
      },
      mixed: {
        title: "Entraînement : arêtes au hasard",
        text: [
          "Regarde les arêtes des deux étages avant de tourner quoi que ce soit. Un algorithme ou deux ?",
        ],
      },
    },
  },
  sq1BothCorners: {
    title: "Coins : les deux étages à la fois",
    steps: {
      goal: {
        title: "Quatre algorithmes pour deux étages",
        text: [
          "Jusqu'ici, tu résolvais les coins du haut, puis ceux du bas. Il fallait deux longs algorithmes ou plus. Maintenant, un seul fait les deux, et en plus il est plus court.",
          "Il y en a quatre nouveaux. Tous commencent par `(1,0)` et finissent par `(-1,0)`. Entre les deux, il n'y a que des quarts de tour : ils sont donc faciles à retenir.",
          "Les cubeurs appellent cette partie CP, pour « corner permutation » (permutation des coins) : chaque coin va à sa place finale.",
        ],
      },
      count: {
        title: "Compte les paires des deux étages",
        text: [
          "Tu sais ce qu'est une paire : deux coins côte à côte, avec la même couleur sur le côté qu'ils partagent.",
          "Un étage a quatre paires, ou une, ou aucune. Regarde les deux étages, et tu sais quel algorithme il faut.",
          "Ici, il y a une paire en haut, à gauche : les deux coins y sont bleus. En bas, il n'y en a aucune.",
        ],
      },
      pairs: {
        title: "Une paire dans les deux étages",
        text: [
          "C'est le cas le plus fréquent. Tiens les deux paires derrière, en haut et en bas.",
          "Puis fais `(1,0) / (-3,0) / (3,3) / (0,-3) / (-1,0)`. Les deux coins de devant changent de place, dans les deux étages.",
        ],
        notes: [
          "`(1,0)` et `/` : le petit tour.",
          "`(-3,0)` et `/` : seulement l'étage du haut.",
          "`(3,3)` et `/` : les deux étages.",
          "`(0,-3)` et `/` : seulement l'étage du bas.",
          "`(-1,0)` : bien droit de nouveau. Tous les coins sont bons !",
        ],
      },
      none: {
        title: "Aucune paire dans les deux étages",
        text: [
          "C'est l'algorithme le plus court. Peu importe comment tu le tiens.",
          "Fais `(1,0) / (3,-3) / (-3,3) / (-1,0)` : aller et retour.",
        ],
        notes: [
          "`(1,0)` et `/` : le petit tour.",
          "`(3,-3)` et `/` : les deux étages tournent, en sens inverse.",
          "`(-3,3)` et `/` : et les deux reviennent.",
          "`(-1,0)` : bien droit de nouveau. Tous les coins sont bons !",
        ],
      },
      noneOnTop: {
        title: "Aucune paire en haut, une en bas",
        text: [
          "Tiens la paire du bas à gauche.",
          "Seul l'étage sans paire doit travailler, donc ici celui du haut. Il fait l'aller et retour, deux fois : `(1,0) / (3,0) / (-3,0) / (3,0) / (-3,0) / (-1,0)`.",
        ],
        notes: [
          "`(1,0)` et `/` : le petit tour.",
          "`(3,0)` et `/` : l'étage du haut fait l'aller.",
          "`(-3,0)` et `/` : et le retour.",
          "`(3,0)` et `/` : encore une fois l'aller.",
          "`(-3,0)` et `/` : et le retour.",
          "`(-1,0)` : bien droit de nouveau. Tous les coins sont bons !",
        ],
      },
      noneBelow: {
        title: "Une paire en haut, aucune en bas",
        text: [
          "La même chose à l'envers. Tiens la paire du haut à gauche.",
          "Cette fois, c'est l'étage du bas qui travaille : `(1,0) / (0,3) / (0,-3) / (0,3) / (0,-3) / (-1,0)`.",
        ],
        notes: [
          "`(1,0)` et `/` : le petit tour reste en haut.",
          "`(0,3)` et `/` : l'étage du bas fait l'aller.",
          "`(0,-3)` et `/` : et le retour.",
          "`(0,3)` et `/` : encore une fois l'aller.",
          "`(0,-3)` et `/` : et le retour.",
          "`(-1,0)` : bien droit de nouveau. Tous les coins sont bons !",
        ],
      },
      rest: {
        title: "Un étage est déjà fini",
        text: [
          "Un étage a quatre paires, et l'autre en a une ? Alors prends les longs mouvements que tu connais pour un seul étage.",
          "Un étage a quatre paires, et l'autre n'en a aucune, comme ici ? Alors fais deux fois les mouvements pour une paire dans les deux étages : `(1,0) / (-3,0) / (3,3) / (0,-3) / (-1,0)`.",
          "Entre les deux, ne tourne pas l'étage qui était fini.",
        ],
        notes: [
          "`(1,0) / (-3,0) / (3,3) / (0,-3) / (-1,0)` : maintenant, les deux étages ont une paire. En bas, elle est derrière.",
          "`(6,0)` : la paire du haut va derrière aussi.",
          "`(1,0) / (-3,0) / (3,3) / (0,-3) / (-1,0)` : et encore une fois. Tous les coins sont bons !",
        ],
      },
      practice: {
        title: "Entraînement : lequel des quatre ?",
        text: [
          "Une paire dans les deux : derrière, et `(1,0) / (-3,0) / (3,3) / (0,-3) / (-1,0)`. Aucune dans les deux : `(1,0) / (3,-3) / (-3,3) / (-1,0)`.",
          "Une paire dans un seul étage : tiens-la à gauche. Aucune en haut : `(1,0) / (3,0) / (-3,0) / (3,0) / (-3,0) / (-1,0)`. Aucune en bas : `(1,0) / (0,3) / (0,-3) / (0,3) / (0,-3) / (-1,0)`.",
        ],
      },
      mixed: {
        title: "Entraînement : coins au hasard",
        text: [
          "Compte d'abord les paires des deux étages. Puis tiens-les comme il faut, et fais un algorithme.",
        ],
      },
    },
  },
  sq1BothEdges: {
    title: "Arêtes : les deux étages à la fois",
    steps: {
      goal: {
        title: "Deux nouveaux pour les arêtes",
        text: [
          "Jusqu'ici, ce sont les arêtes qui demandaient le plus de mouvements. Tu connais un algorithme pour elles, et il échange toujours deux voisines dans les deux étages. Deux autres économisent beaucoup de tours.",
          "Les cubeurs appellent cette partie EP, pour « edge permutation » (permutation des arêtes) : chaque arête va à sa place finale.",
        ],
      },
      count: {
        title: "Compte les arêtes mal placées",
        text: [
          "D'abord, tourne chaque étage dans ta tête, jusqu'à ce que ses coins aillent bien. Une arête est bonne quand elle est entre les deux coins qui ont sa couleur.",
          "Compte maintenant combien d'arêtes sont mal placées, en haut et en bas. Ici, il y en a deux dans les deux étages, et elles sont face à face : devant et derrière.",
          "Deux et deux, ou trois et trois ? Alors un seul algorithme peut suffire.",
        ],
      },
      swap: {
        title: "Deux voisines dans les deux étages",
        text: [
          "Celui-là, tu le connais. Tiens les arêtes mal placées devant et à droite, en haut et en bas.",
          "Puis fais `(1,-3) / (0,3) / (-1,-1) / (1,-2) / (-1,3)`. Essaie maintenant sans pause.",
        ],
        notes: [
          "`(1,-3)` et `/` : le petit tour en haut, un quart de tour en bas.",
          "`(0,3)` et `/` : l'étage du bas revient.",
          "`(-1,-1)` et `/` : les deux étages, un en arrière.",
          "`(1,-2)` et `/` : un en haut, deux en arrière en bas.",
          "`(-1,3)` : bien droit de nouveau. Résolu !",
        ],
      },
      opposite: {
        title: "Deux face à face",
        text: [
          "Les arêtes mal placées sont face à face, en haut et en bas. Tiens-les devant et derrière.",
          "Puis fais `(1,0) / (5,-1) / (-5,1) / (5,0)`. C'est le plus court de tous.",
        ],
        notes: [
          "`(1,0)` et `/` : le petit tour.",
          "`(5,-1)` et `/` : presque un demi-tour en haut, un en arrière en bas.",
          "`(-5,1)` et `/` : les deux reviennent.",
          "`(5,0)` : l'étage du haut continue jusqu'à ce qu'il aille bien. Résolu !",
        ],
      },
      three: {
        title: "Trois dans les deux étages",
        text: [
          "Dans les deux étages, trois arêtes sont mal placées, et une est bonne. Tiens la bonne à gauche, en haut et en bas.",
          "Regarde maintenant les arêtes de devant. Celle du haut doit aller derrière, et celle du bas doit aller à droite. Alors fais `(1,0) / (5,-1) / (-3,0) / (1,1) / (-3,0) / (5,0)`.",
          "Il commence et finit comme le précédent. Si les arêtes de devant doivent aller ailleurs, commence par l'échange de deux voisines.",
        ],
        notes: [
          "`(1,0)` et `/` : le petit tour.",
          "`(5,-1)` et `/` : comme avant.",
          "`(-3,0)` et `/` : un quart de tour en arrière en haut.",
          "`(1,1)` et `/` : les deux étages, un plus loin.",
          "`(-3,0)` et `/` : encore une fois le quart de tour.",
          "`(5,0)` : l'étage du haut continue jusqu'à ce qu'il aille bien. Résolu !",
        ],
      },
      others: {
        title: "Tout le reste",
        text: [
          "Ici, les quatre arêtes du haut sont mal placées, et deux en bas. Aucun algorithme ne fait ça en une fois.",
          "Alors échange une fois des voisines, pour que plus d'arêtes soient bonnes qu'avant. Ensuite, recompte. Deux algorithmes suffisent presque toujours.",
        ],
        notes: [
          "`(1,-3) / (0,3) / (-1,-1) / (1,-2) / (-1,3)` : maintenant, trois sont mal placées en haut et trois en bas, et ça, tu connais.",
          "`(4,0)` : un quart de tour amène la bonne à gauche, et le petit tour est déjà dedans.",
          "`/ (5,-1) / (-3,0) / (1,1) / (-3,0) / (5,0)` : résolu !",
        ],
      },
      last: {
        title: "Seulement deux en haut : apprends le long",
        text: [
          "La parité arrive environ une fois sur deux. Ça vaut donc la peine d'apprendre le long algorithme par cœur. Prends une partie par jour, et il reste dans ta tête.",
          "La première et la dernière partie sont presque seulement des quarts de tour. Dans les deux parties du milieu, les étages tournent de deux et de quatre, et la forme disparaît.",
        ],
        notes: [
          "`/ (-3,0) / (0,3) / (0,-3) / (0,3) /` : le haut une fois en arrière, puis trois fois l'étage du bas.",
          "`(2,0) / (0,2) / (-2,0) /` : deux en haut, deux en bas, deux en arrière en haut.",
          "`(4,0) / (0,-2) / (0,2) /` : quatre en haut, deux en arrière en bas, et deux de nouveau.",
          "`(-1,4) / (0,-3) / (0,3)` : la forme est revenue, et l'étage du bas fait l'aller et retour. Les deux arêtes sont bonnes !",
        ],
      },
      practice: {
        title: "Entraînement : un algorithme",
        text: [
          "Chacun de ces cas ne demande qu'un algorithme. Voisines : `(1,-3) / (0,3) / (-1,-1) / (1,-2) / (-1,3)`. Face à face : `(1,0) / (5,-1) / (-5,1) / (5,0)`.",
          "Trois et trois : les bonnes à gauche, et `(1,0) / (5,-1) / (-3,0) / (1,1) / (-3,0) / (5,0)`. Seulement deux en haut : le long.",
        ],
      },
      mixed: {
        title: "Entraînement : arêtes au hasard",
        text: [
          "Tous les coins sont bons. Finis les arêtes, puis tourne les étages jusqu'à ce qu'ils aillent avec celui du milieu. L'entraîneur d'algorithmes a ces cas avec un chronomètre.",
        ],
      },
    },
  },
  sq1SolveFaster: {
    title: "Ta résolution du Square-1, plus vite",
    steps: {
      start: {
        title: "Deux tours n'en font qu'un",
        text: [
          "Tu peux regarder le Square-1 avant de commencer : en compétition, pendant 15 secondes. Cherche trois coins qui se suivent, et prévois les premiers tours vers l'étoile.",
          "Autre chose fait gagner du temps partout. Un algorithme finit souvent par un tour d'un étage, et le suivant commence par un tour. Fais les deux à la fois, sans t'arrêter.",
          "Ici, les arêtes blanches finissent par `(0,1)`, et les coins commencent par `(1,0)`. Ensemble, ça fait `(1,1)`.",
        ],
        notes: [
          "`(1,0) / (3,0) / (-1,-1) / (-3,0) /` : deux voisines descendent. Regarde déjà les coins.",
          "`(1,1)` : la fin du premier et le début du suivant, en un seul tour.",
          "`/ (3,-3) / (-3,3) / (-1,0)` : aucune paire dans les deux étages. Résolu !",
        ],
      },
      full: {
        title: "Résous le Square-1 entier",
        text: [
          "L'étoile, la forme d'un cube et les coins blancs, comme avant. Puis les arêtes blanches, tous les coins, et toutes les arêtes, avec tes nouveaux algorithmes.",
          "Tes mouvements et ta plus longue pause sont affichés en dessous.",
        ],
      },
    },
  },
};

export const ownSquare1 = {
  layers:
    "Les deux étages : celui du haut vu d'en haut, celui du bas vu d'en dessous",
  pieces: "Pièces qui restent",
  middleLayer: "Étage du milieu",
  steps: {
    hold: {
      title: "D'abord, tiens-le bien",
      text: "Tourne les deux étages jusqu'à ce que `/` marche. Regarde l'étage du milieu de face : la partie à gauche de la coupe doit être petite et rouge. Elle est orange ? Fais faire un demi-tour à tout le puzzle, comme sur une table. Elle est grande ? Retourne le puzzle à l'envers. Une autre couleur ? L'application ne connaît pas encore un tel Square-1.",
    },
    upper: {
      title: "L'étage du haut",
      text: "Regarde-le d'en haut. Commence devant, à droite de la coupe, et fais le tour vers la droite. Touche chaque pièce ici dans cet ordre. La place éclairée est la prochaine.",
    },
    lower: {
      title: "Maintenant l'étage du bas",
      text: "Bascule le puzzle en arrière, pour le voir d'en dessous. Commence par le bord supérieur, à droite de la coupe, et fais encore le tour vers la droite.",
    },
    correct: {
      title: "Corrige cette pièce",
      text: "Touche la bonne pièce ci-dessous. Ou touche une autre pièce de la même taille dans l'image, et les deux s'échangent.",
    },
    swap: {
      title: "Corrige cette pièce",
      text: "Touche la pièce qui va à cette place. Si les deux ont la même taille, elles s'échangent.",
    },
    middle: {
      title: "Enfin, l'étage du milieu",
      text: "Tiens de nouveau le puzzle normalement, et regarde l'étage du milieu de face. Lequel est-ce ?",
    },
    compare: {
      title: "C'est bien ton Square-1 ?",
      text: "Compare les deux étages avec le tien. Quelque chose est différent ? Touche cette pièce dans l'image pour la corriger.",
    },
  },
  middle: {
    straight: "Droit, tout rouge",
    turned: "Pas droit, avec de l'orange",
  },
  likeThis: "Comme ça",
  orLikeThis: "ou comme ça",
  changeColours: "Changer les pièces",
  undo: "Enlever la dernière",
  ready: "Je le tiens comme ça",
  confirmClear: "Effacer toutes les pièces de ce Square-1 ?",
  problems: {
    overCut:
      "Seule une arête va à cette place, car un coin serait sur la coupe. Il y a un coin sur le tien ? Alors compare encore les pièces d'avant, ou tourne l'étage jusqu'à ce que `/` marche.",
    otherSize:
      "Un coin est deux fois plus large qu'une arête, donc ils ne peuvent pas simplement s'échanger. Touche encore la pièce marquée pour la laisser, et enlève les dernières jusqu'à celle-là.",
  },
  finished:
    "Ce Square-1 est résolu. Pour en résoudre un autre, entre ses pièces.",
  check: {
    holdMiniAtStart:
      "Tiens ton Square-1 comme au début : la petite partie rouge de l'étage du milieu devant à gauche.",
    holdMini: "Tiens ton Square-1 de la même façon que celui-ci.",
    look: "Compare les deux étages avec l'image à plat, et l'étage du milieu aussi.",
    lostTitle: "Alors on repart de ton Square-1",
    lostWithoutCentres:
      "Ce n'est pas grave. Entre encore toutes les pièces, et l'application trouve le chemin à partir de là.",
  },
};
