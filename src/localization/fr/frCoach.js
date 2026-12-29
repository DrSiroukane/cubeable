// Everything for a coach. Said to the coach, but the tasks are for the class.
import { minxSessions } from "./frMinxPages.js";

export const coach = {
  iTeach: "J'enseigne aux autres",
  // The menu at the top, for who is sometimes the one and sometimes the other.
  role: { choice: "Élève ou coach", learner: "Élève", coach: "Coach" },
  start: {
    title: "Tu enseignes aux autres ?",
    text: "Alors il y a une autre première page pour toi, avec des séances toutes prêtes pour une classe ou un club, et des leçons aussi grandes que des diapositives. Ta propre progression reste comme elle est.",
    button: "Ouvrir les pages pour les coachs",
  },
  stop: {
    title: "Ce sont les pages pour les coachs",
    text: "Tes propres leçons et ta progression sont toujours là.",
    button: "Revenir à l'apprentissage",
  },
  intro:
    "Montre un peu, laisse tout le monde essayer, puis regarde les cubes. Chaque séance a tout cela, prêt pour toi.",
  before: {
    title: "Avant la première séance",
    tips: [
      "Le mieux est un cube par personne. On peut aussi en partager un à deux : l'un tourne, et l'autre dit le mouvement suivant.",
      "Regarde les couleurs des cubes. Le jaune doit être en face du blanc, le vert en face du bleu, et le rouge en face de l'orange.",
      "Un cube que quelqu'un a démonté est peut-être impossible à résoudre. Entre ses couleurs dans Résoudre, et l'application te le dit.",
      "Imprime l'aide-mémoire pour tout le monde. Il est bien aussi pour pratiquer à la maison.",
      "Les durées ne sont qu'un point de départ. Reste sur une partie jusqu'à ce que la plupart y arrivent.",
    ],
  },
  minutes: (count) => `Environ ${count} minutes`,
  wasHere: "Tu étais ici la dernière fois",
  atTheEnd: "À la fin :",
  part: (number, total) => `Partie ${number} sur ${total}`,
  show: "Montre",
  showButton: "Montrer au groupe",
  needsBigScreen:
    "Pour le montrer à tout le monde, ouvre cette page sur un ordinateur ou une tablette. Sur ton téléphone, tu peux garder ce plan en main.",
  tryIt: "Tout le monde essaie",
  checkEach: {
    cube: "Regarde chaque cube",
    pyramid: "Regarde chaque pyramide",
    skewb: "Regarde chaque Skewb",
    square1: "Regarde chaque Square-1",
    megaminx: "Regarde chaque Megaminx",
  },
  help: "Si quelqu'un est bloqué",
  // Above the sessions about a faster way.
  faster: "Plus vite, pour ceux qui savent déjà le résoudre",
  nextSession: "Séance suivante :",
  more: {
    title: "Encore plus pour ton groupe",
    text: "Montre n'importe quelle autre leçon, aussi sur les plus grands cubes et sur la résolution à l'aveugle.",
    timer: "Chronomètre pour un concours",
  },
  yourTurn: "À vous !",
  helpOthers:
    "Terminé ? Aide quelqu'un d'autre, avec des mots et pas avec tes mains.",
  clock: {
    label: "Temps restant",
    start: "Lancer le compte à rebours",
    pause: "Mettre en pause",
    more: "Une minute de plus",
    less: "Une minute de moins",
    over: "C'est fini. On ne touche plus à rien !",
  },
  sessions: {
    meet: {
      title: "Découvrir le cube",
      goal: "Tout le monde connaît les pièces et sait lire un mouvement.",
      rounds: [
        {
          title: "Les pièces",
          task: "Tiens ton cube avec le centre jaune en haut et le centre vert devant. Trouve l'arête blanche et rouge. Trouve ensuite le coin blanc, rouge et vert.",
          checks: [
            "Ils cherchent une pièce par ses couleurs, et distinguent une arête d'un coin.",
            "Demande : un centre peut-il aller ailleurs ? Non, il tourne seulement sur place.",
          ],
          help: "Pose ton doigt sur un autocollant, et demande quelles autres couleurs a cette pièce. Tournez ensuite le cube ensemble pour les voir.",
        },
        {
          title: "Les mouvements",
          task: "Regarde bien ton cube. Fais ensuite `R U R' U'` six fois, lentement, en disant chaque lettre. Est-il comme avant ?",
          checks: [
            "Le cube reste dans la même position dans leurs mains, et une seule face tourne.",
            "Avec `R`, le côté droit monte, et avec `R'`, il redescend.",
          ],
          help: "Dis-le avec des mots : la droite monte, le haut va à gauche, la droite descend, le haut va à droite. Faites-le ensemble, un mouvement à la fois.",
        },
      ],
    },
    cross: {
      title: "La croix blanche",
      goal: "Tout le monde a une croix blanche qui correspond aux centres.",
      rounds: [
        {
          title: "Les arêtes blanches autour du jaune",
          task: "Tiens le centre jaune en haut. Place les quatre arêtes blanches autour de lui.",
          checks: [
            "Le centre entre les quatre arêtes blanches est jaune, et pas blanc.",
            "Les autocollants blancs des quatre arêtes sont tournés vers le haut.",
          ],
          help: "Souvent, une nouvelle arête en chasse une qui était déjà en haut. Tourne d'abord le haut, pour avoir une place libre.",
        },
        {
          title: "Descendre vers le centre blanc",
          task: "Prends une arête blanche. Tourne le haut jusqu'à ce que sa couleur de côté corresponde au centre en dessous. Tourne ensuite cette face deux fois. Fais pareil avec les trois autres.",
          checks: [
            "Il y a une croix blanche en bas.",
            "La couleur de côté de chaque arête correspond à son centre.",
          ],
          help: "La croix est blanche, mais un côté ne correspond pas ? Remonte cette arête en haut avec un demi-tour, et trouve d'abord son centre.",
        },
      ],
    },
    corners: {
      title: "Les coins blancs",
      goal: "Tout le monde sait finir l’étage blanc.",
      rounds: [
        {
          title: "Le premier coin",
          task: "Trouve un coin blanc en haut, et tourne le haut jusqu'à ce qu'il soit au-dessus de sa place finale. Tiens-le devant à droite. Répète `R U R' U'` jusqu'à ce qu'il soit bien placé.",
          checks: [
            "Le blanc est en bas, et les deux couleurs de côté correspondent.",
            "Ils finissent toujours les quatre mouvements avant de regarder.",
          ],
          help: "Comptez les quatre mouvements ensemble à voix haute. Si on s'arrête au milieu, on perd la croix.",
        },
        {
          title: "Tout l’étage",
          task: "Finis l’étage blanc. Un coin est bloqué en bas ? Remonte-le d'abord en haut.",
          checks: [
            "Les quatre coins sont bien placés, aussi sur les côtés.",
            "Ils tournent tout le cube vers la place vide suivante, et gardent le blanc en bas.",
          ],
          help: "Demande-leur de te montrer un coin. La plupart des erreurs sont au début : le coin n'est pas encore au-dessus de sa propre place.",
        },
      ],
    },
    middle: {
      title: "L’étage du milieu",
      goal: "Tout le monde sait placer une arête au milieu, des deux côtés.",
      rounds: [
        {
          title: "À gauche ou à droite",
          task: "Trouve en haut une arête sans jaune. Fais correspondre sa couleur de côté avec le centre en dessous. Va-t-elle à droite ou à gauche ? Dis-le d'abord, puis fais les mouvements.",
          checks: [
            "Ils font correspondre la couleur de côté avant de commencer.",
            "La couleur du dessus leur dit le côté, et ils savent dire pourquoi.",
          ],
          help: "Faites les premiers mouvements ensemble, et regardez où va l'arête : elle s'éloigne d'abord de sa place. Cela surprend tout le monde.",
        },
        {
          title: "Les quatre arêtes",
          task: "Finis l’étage du milieu. Pas d'arête sans jaune en haut ? Alors il y en a une de bloquée : sors-la d'abord.",
          checks: [
            "Les deux premiers étages sont finis sur tous les côtés.",
            "Ils savent encore quoi faire quand une arête est bloquée.",
          ],
          help: "L’étage blanc est cassé après un mauvais mouvement ? Réparez-le d'abord avec les mouvements de la dernière séance. C'est un bon exercice.",
        },
      ],
    },
    yellow: {
      title: "La croix jaune",
      goal: "Tout le monde a une croix jaune qui correspond aux centres.",
      rounds: [
        {
          title: "Une ligne, un L ou seulement le centre",
          task: "Que montrent les arêtes jaunes en haut : une ligne, un L ou seulement le centre ? Tiens-le dans le bon sens, et fais `F R U R' U' F'`. Regarde ensuite à nouveau.",
          checks: [
            "Ils tiennent une ligne de gauche à droite, et un L derrière et à gauche.",
            "Les deux premiers étages sont toujours finis.",
          ],
          help: "Seules les arêtes comptent ici. Couvrez les coins avec les doigts, et demande à nouveau ce qu'ils voient.",
        },
        {
          title: "Faire correspondre les arêtes",
          task: "Tourne le haut jusqu'à ce que deux arêtes correspondent à leurs centres. Tiens ces deux-là derrière et à droite, et fais `R U R' U R U2 R'`. Tourne ensuite le haut jusqu'à ce que les quatre correspondent.",
          checks: [
            "Les quatre arêtes jaunes correspondent aux centres sur leurs côtés.",
            "Ils savent quoi faire si les deux arêtes sont l'une en face de l'autre.",
          ],
          help: "Pose un doigt sur chacune des deux arêtes qui correspondent, et tourne tout le cube jusqu'à ce que les doigts soient derrière et à droite.",
        },
      ],
    },
    last: {
      title: "Les derniers coins",
      goal: "Tout le monde a résolu un cube avec ton aide.",
      rounds: [
        {
          title: "Chaque coin à sa place",
          task: "Trouve un coin qui est déjà à sa place finale, même s'il est mal orienté. Tiens-le devant à droite, et fais `U R U' L' U R' U' L`. Ce n'est pas encore bon ? Recommence.",
          checks: [
            "Chaque coin a les trois couleurs des centres qui l'entourent.",
            "Ils ne s'inquiètent pas encore des coins mal orientés.",
          ],
          help: "Lisez à voix haute les trois couleurs d'un coin, puis les trois centres autour de lui. Ce sont les mêmes ? Alors il est à sa place.",
        },
        {
          title: "Les orienter, et c'est résolu",
          task: "Tiens un coin mal orienté devant à droite. Répète `R' D' R D` jusqu'à ce que le jaune soit en haut. Tourne ensuite seulement le haut, et prends le coin suivant.",
          checks: [
            "Entre deux coins, ils tournent seulement le haut, et jamais tout le cube.",
            "Ils finissent toujours les quatre mouvements, même si le jaune est déjà en haut.",
          ],
          help: "Dis-le avant qu'ils commencent : le cube aura l'air cassé, et c'est normal. Reste à côté d'eux jusqu'au dernier coin.",
        },
      ],
    },
    whole: {
      title: "Un cube entier, sans aide",
      goal: "Tout le monde a résolu un cube entier, avec ou sans l'aide-mémoire.",
      rounds: [
        {
          title: "Du mélange à la résolution",
          task: "Mélange bien ton cube, et résous-le. Regarde ton aide-mémoire quand tu ne sais pas comment continuer.",
          checks: [
            "Ils savent quelle partie vient ensuite.",
            "Demande quels mouvements ils connaissent déjà sans l'aide-mémoire, et réjouis-toi avec eux.",
          ],
          help: "Ne leur prends pas le cube des mains. Demande ce qui est déjà fini, et laisse-les trouver cette partie sur l'aide-mémoire.",
        },
      ],
    },
    fullPairs: {
      title: "Reconnaître une paire tout de suite",
      goal: "Tout le monde sait dire quel est le cas d'une paire, et en résout quatre nouveaux avec un algorithme chacun.",
      rounds: [
        {
          title: "Différentes, ou la même ?",
          task: "C'est pour ceux qui connaissent les paires du niveau 2. Travaillez à deux, avec un cube résolu, le blanc en bas. L'un fait `R U' R' U' R U' R' U` ou `R U R' U2 R U' R' U`, et donne le cube sans le tourner. L'autre dit ce qu'il y a : des couleurs différentes en haut, ou la même ? Différentes, c'est `U' R U R' U R U R'`, et la même, c'est `U' R U R' U2 R U' R'`.",
          checks: [
            "Ils regardent d'abord, et tournent seulement ensuite : où est le blanc, où est l'arête, et que montrent les deux en haut ?",
            "Ils tiennent tout le temps la place de la paire devant à droite.",
          ],
          help: "Ça n'a pas marché ? Alors résolvez la paire comme au niveau 2, et refaites le cas. Fais-leur faire les trois mouvements de chaque partie sans s'arrêter.",
        },
        {
          title: "Une pièce est déjà dedans",
          task: "De nouveau à deux, avec un cube résolu. L'un fait `R U R' U' R U R'` ou `R U' R' U2 R U' R' U'`. L'autre dit quelle pièce est déjà en bas, le coin ou l'arête, et résout. Pour le coin, c'est `R U' R' U R U' R'`, et pour l'arête, `U R U R' U2 R U R'`.",
          checks: [
            "Ils disent à voix haute quelle pièce est dedans, avant le premier mouvement.",
            "Ils remarquent que les deux algorithmes ont deux parties : une pièce sort, et les deux entrent.",
          ],
          help: "Laisse-les s'arrêter après les trois premiers mouvements, et regarder où sont maintenant les deux pièces. Celui qui le voit peut retenir la suite.",
        },
      ],
    },
    oneHand: {
      title: "D'une seule main",
      goal: "Tout le monde sait faire les quatre mouvements avec la main gauche seulement, et insérer une paire avec `R` et `U`.",
      rounds: [
        {
          title: "Une main, quatre mouvements",
          task: "C'est pour ceux qui connaissent le niveau 2. Prends un cube résolu dans la main gauche, et mets la main droite dans le dos. Fais `R U R' U'` lentement, six fois. Le cube est alors résolu de nouveau.",
          checks: [
            "Le pouce est sur le centre de devant, et le majeur sur le centre de derrière.",
            "L'annulaire tourne le côté droit, et l'index tourne le haut.",
          ],
          help: "C'est trop dur ? Laisse-les appuyer le cube un instant sur la table, ou donne-leur un cube qui tourne légèrement. Arrêtez après dix minutes et secouez la main. Personne ne continue si ça fait mal.",
        },
        {
          title: "Une paire avec deux côtés",
          task: "Travaillez à deux, avec un cube résolu, le blanc en bas. L'un fait `R U R' U'` ou `R' U' R`, tourne un peu le cube entier, et le donne. L'autre regarde l'arête en haut, et tourne le cube entier jusqu'à ce que la couleur de son côté soit à droite. Maintenant la paire entre avec la main gauche seulement : avec `U R U' R'` devant, ou avec `R' U R` derrière.",
          checks: [
            "Ils disent à voix haute la couleur sur le côté de l'arête, avant le premier mouvement.",
            "Ils savent si la place est devant ou derrière, avant de commencer.",
          ],
          help: "Ça n'a pas marché ? Alors laisse-les le faire une fois avec les deux mains, et seulement ensuite avec une seule. Ils doivent d'abord voir où va la paire, et la vitesse vient bien plus tard.",
        },
      ],
    },
    miniLayer: {
      title: "L’étage blanc",
      goal: "Tout le monde sait faire le premier étage d'un 2x2.",
      rounds: [
        {
          title: "Quatre coins",
          task: "Commence par n'importe quel coin blanc, et tiens-le avec le blanc en bas. Trouve le coin qui va à côté, et amène-le là avec `R U R' U'`.",
          checks: [
            "Les couleurs sur les côtés correspondent aussi, et pas seulement le blanc.",
            "Ils finissent toujours les quatre mouvements avant de regarder.",
          ],
          help: "Il n'y a pas de centres ici. Pose un doigt sur le premier coin, et fais-leur lire ses couleurs de côté : le coin suivant doit y correspondre.",
        },
      ],
    },
    miniPlaces: {
      title: "Les coins jaunes",
      goal: "Tout le monde sait amener les coins jaunes à leur place.",
      rounds: [
        {
          title: "Chaque coin à sa place",
          task: "Tourne le haut jusqu'à ce qu'un seul coin soit à sa place finale. Tiens-le devant à droite, et fais `U R U' L' U R' U' L`.",
          checks: [
            "Chaque coin jaune a les mêmes couleurs de côté que le coin blanc en dessous.",
            "Ils ne s'inquiètent pas encore des coins mal orientés.",
          ],
          help: "Jamais un seul ? Alors fais les mouvements une fois depuis n'importe quel côté, et regarde à nouveau.",
        },
      ],
    },
    miniTwist: {
      title: "La dernière étape",
      goal: "Tout le monde a résolu un 2x2 entier.",
      rounds: [
        {
          title: "Le jaune en haut",
          task: "Tiens un coin mal orienté devant à droite. Répète `R' D' R D` jusqu'à ce que le jaune soit en haut. Tourne ensuite seulement le haut, et prends le coin suivant.",
          checks: [
            "Entre deux coins, ils tournent seulement le haut, et jamais tout le cube.",
            "Ils finissent toujours les quatre mouvements, même si le jaune est déjà en haut.",
          ],
          help: "Dis-le avant qu'ils commencent : l’étage blanc aura l’air cassé, et c’est normal. Il se répare tout seul à la fin.",
        },
        {
          title: "Un 2x2 entier",
          task: "Mélange bien ton 2x2, et résous-le depuis le début.",
          checks: [
            "Ils savent quelle partie vient ensuite.",
            "Demande quels mouvements ils connaissent déjà sans l'aide-mémoire, et réjouis-toi avec eux.",
          ],
          help: "Ne leur prends pas le cube des mains. Demande ce qui est déjà fini, et laisse-les trouver cette partie sur l'aide-mémoire.",
        },
      ],
    },
    pyraMeet: {
      title: "Découvrir la pyramide",
      goal: "Tout le monde sait lire un mouvement, et toutes les pièces faciles sont bonnes.",
      rounds: [
        {
          title: "Les pièces",
          task: "Tiens ta pyramide avec le jaune en bas et le vert devant. Trouve une pointe, un centre et une arête. Trouve ensuite l'arête jaune et verte.",
          checks: [
            "Ils distinguent les pièces par leurs autocollants : une arête en a deux, et un centre en a trois.",
            "Demande : quelles pièces peuvent aller ailleurs ? Seulement les arêtes.",
          ],
          help: "Tourne lentement un coin, et demande ce qui bouge avec lui : sa pointe, son centre et les trois arêtes autour. Sur certaines pyramides, le rouge et le bleu sont inversés. Ce n'est pas grave.",
        },
        {
          title: "Pointes et centres",
          task: "Mélange ta pyramide. Tourne chaque pointe jusqu'à ce qu'elle corresponde au centre juste en dessous. Tourne ensuite les coins de gauche, de droite et de derrière jusqu'à ce que leur jaune soit en bas.",
          checks: [
            "Chaque pointe a les mêmes couleurs que son centre, sur tous ses côtés.",
            "Les trois centres du bas montrent leur jaune en bas. Les arêtes ne comptent pas encore.",
          ],
          help: "Un coin n'a que trois positions. Il est encore faux après un tour ? Tourne-le encore une fois dans le même sens, et il est bon.",
        },
      ],
    },
    pyraBottom: {
      title: "Le côté jaune",
      goal: "Tout le monde sait finir le côté jaune.",
      rounds: [
        {
          title: "La première arête",
          task: "Tiens un emplacement vide en bas devant. Trouve son arête en haut, et tourne le haut jusqu'à ce qu'elle montre devant la couleur de la face avant. À gauche : `R U' R'`. À droite : `L' U L`.",
          checks: [
            "Ils choisissent l'arête par ses deux couleurs, et pas seulement par le jaune.",
            "La couleur de la face avant est face à eux avant qu'ils commencent, et pas le jaune.",
          ],
          help: "Dis-le avec des mots : ouvre l'emplacement, amène l'arête, et referme. Faites les trois mouvements ensemble, un à la fois.",
        },
        {
          title: "Tout le côté",
          task: "Finis le côté jaune. Une arête est déjà en bas, mais fausse ? Tiens-la devant et fais `R U' R'` : elle remonte.",
          checks: [
            "Les couleurs autour du côté jaune correspondent aussi.",
            "Ils tournent toute la pyramide vers l'emplacement vide suivant, et gardent le jaune en bas.",
          ],
          help: "Le côté jaune est cassé après un mauvais tour ? Remettez d'abord les trois coins du bas, avec le jaune en bas. Cherchez ensuite de nouveau les emplacements vides.",
        },
      ],
    },
    pyraLast: {
      title: "Les trois dernières arêtes",
      goal: "Tout le monde a résolu une pyramide avec ton aide.",
      rounds: [
        {
          title: "En rond jusqu'à leur place",
          task: "Tourne le haut jusqu'à ce que son centre corresponde aux côtés en dessous. Aucune arête du haut n'est à sa place finale ? Alors fais `R U R' U R U R'`, et regarde de nouveau. Parfois, il faut faire les mouvements deux fois.",
          checks: [
            "Ils règlent d'abord le centre du haut, avant de regarder les arêtes.",
            "Ils savent qu'une arête retournée peut déjà être à sa place finale.",
          ],
          help: "Fais-leur lire à voix haute les deux couleurs d'une arête. Est-elle entre ces deux côtés ? Alors les trois arêtes sont bien placées, et ils peuvent s'arrêter.",
        },
        {
          title: "En retourner deux, et c'est résolu",
          task: "Deux arêtes sont retournées ? Tiens-les à gauche et à droite de la face avant. Puis fais `R' L R L' U L' U' L`.",
          checks: [
            "L'arête finie est derrière avant qu'ils commencent.",
            "Ils font les huit mouvements sans tourner la pyramide dans leurs mains.",
          ],
          help: "Dites les mouvements à voix haute, en deux groupes de quatre. Ça n'a pas marché ? Refaites d'abord le côté jaune. Ça va plus vite à chaque fois.",
        },
      ],
    },
    pyraWhole: {
      title: "Une pyramide entière, sans aide",
      goal: "Tout le monde a résolu une pyramide entière, avec ou sans l'aide-mémoire.",
      rounds: [
        {
          title: "Du mélange à la résolution",
          task: "Mélange bien ta pyramide, et résous-la. Regarde ton aide-mémoire quand tu ne sais pas comment continuer.",
          checks: [
            "Ils savent quelle partie vient ensuite.",
            "Demande quels mouvements ils connaissent déjà sans l'aide-mémoire, et réjouis-toi avec eux.",
          ],
          help: "Ne leur prends pas la pyramide des mains. Demande ce qui est déjà fini, et laisse-les trouver cette partie sur l'aide-mémoire.",
        },
      ],
    },
    pyraFast: {
      title: "Les dernières arêtes d'un coup",
      goal: "Tout le monde résout les trois dernières arêtes avec un seul algorithme.",
      rounds: [
        {
          title: "Les trois tournent en rond",
          task: "Travaillez à deux, avec une pyramide résolue. L'un fait `R U R' U R U R'` ou `R U' R' U' R U' R'`, puis tourne un peu le haut. L'autre remet bien le haut, regarde la rangée du haut, et résout avec l'autre des deux algorithmes.",
          checks: [
            "Ils tournent le haut jusqu'à ce que son centre soit bon, avant de regarder les arêtes.",
            "Ils disent d'abord à quoi ressemble la face avant. Comme le côté droit : `U`. Comme le côté gauche : `U'`.",
          ],
          help: "Les deux algorithmes tournent `R` et `R'` de la même façon. Seul le haut va dans l'autre sens. Fais-leur dire à voix haute seulement les tours du haut.",
        },
        {
          title: "En rond et retournées",
          task: "De nouveau à deux, avec une pyramide résolue. L'un fait `R' U' L' U L R`, `L U R U' R' L'` ou `R' L R L' U L' U' L`. L'autre cherche les bonnes arêtes dans la rangée du haut, tient bien la pyramide, et la résout. L'aide-mémoire montre comment.",
          checks: [
            "Ils regardent les trois côtés, et trouvent deux bonnes arêtes.",
            "Les deux à droite : ils commencent par `R'`. Les deux à gauche : par `L`. Une de chaque : le côté sans bonne arête est devant.",
          ],
          help: "Fais-leur poser un doigt sur chaque bonne arête, et dire à voix haute : droite, ou gauche. Ça n'a pas marché ? Alors résolvez la pyramide comme d'habitude, et préparez un nouveau cas.",
        },
      ],
    },
    pyraFaster: {
      title: "Une pyramide plus rapide, avec un plan",
      goal: "Tout le monde sait prévoir le début, et connaît sa moyenne de cinq résolutions.",
      rounds: [
        {
          title: "Regarde d'abord, tourne ensuite",
          task: "Mélange ta pyramide. Regarde-la pendant 15 secondes, et dis comment tu vas tourner les pointes et les centres. Fais ensuite tout sans pause, et arrête-toi. Fais-le cinq fois, avec un nouveau mélange à chaque fois.",
          checks: [
            "Ils tournent un coin et sa pointe ensemble, sans lâcher.",
            "Pendant qu'ils tournent, leurs yeux cherchent déjà la première arête jaune.",
          ],
          help: "Fais-leur d'abord prévoir seulement les pointes, et plus tard aussi les centres. Un plan court qu'on retient vaut mieux qu'un long qu'on oublie.",
        },
        {
          title: "Cinq résolutions",
          task: "Résous ta pyramide cinq fois, et note chaque temps. Laisse de côté le meilleur et le moins bon. La moyenne des trois autres est ton Ao5. Le chronomètre de l'application le fait pour toi.",
          checks: [
            "Ils passent lentement d'une partie à la suivante, sans s'arrêter. Ça fait gagner plus de temps que des mains rapides.",
            "Ils veulent battre leur propre moyenne, et pas les autres.",
          ],
          help: "Demande où ils s'arrêtent le plus longtemps. Fais-leur ensuite travailler seulement cette partie quelques fois, avant la résolution suivante.",
        },
      ],
    },
    skewbMeet: {
      title: "Découvrir le Skewb",
      goal: "Tout le monde sait lire un mouvement, et le centre blanc a son premier coin.",
      rounds: [
        {
          title: "Les pièces",
          task: "Tiens ton Skewb avec un coin pointé vers toi. Trouve un coin et un centre. Trouve ensuite les deux coins qui ont du blanc et du vert.",
          checks: [
            "Ils distinguent les pièces : un coin a trois autocollants, et un centre est un seul grand carré.",
            "Demande : un centre peut-il aller sur une autre face ? Oui. Sur un cube normal, non.",
          ],
          help: "Tourne lentement une moitié, et demande ce qui bouge avec elle et ce qui reste. Le coin pointé vers toi reste toujours. Sur certains Skewbs, les couleurs sont ailleurs. Ce n'est pas grave.",
        },
        {
          title: "Le centre blanc et un coin",
          task: "Mélange ton Skewb. Tiens le centre blanc en bas, et cherche à côté un coin blanc, aussi avec le blanc en bas. Il n'y en a pas ? Fais-en descendre un du haut avec `U` ou `U'`.",
          checks: [
            "Le centre et un coin à côté ont tous les deux le blanc en bas.",
            "Un coin est pointé vers eux pendant qu'ils tournent, et pas une face.",
          ],
          help: "Regardez d'abord : souvent, c'est déjà fait. Tourné dans le mauvais sens ? Encore un tour dans la même direction, et c'est bon.",
        },
      ],
    },
    skewbLayer: {
      title: "Le côté blanc",
      goal: "Tout le monde sait finir le côté blanc.",
      rounds: [
        {
          title: "Les premiers coins",
          task: "Tiens un emplacement vide en bas devant, et trouve son coin en haut. À gauche, avec le blanc devant : `R U' R'`. À droite, avec le blanc à droite : `L' U L`.",
          checks: [
            "Ils choisissent le coin par ses trois couleurs, et pas seulement par le blanc.",
            "L'emplacement vide est devant avant qu'ils commencent.",
          ],
          help: "Dis-le avec des mots : ouvre l'emplacement, amène le coin, et referme. Faites les trois mouvements ensemble, un à la fois.",
        },
        {
          title: "Tout le côté",
          task: "Finis le côté blanc. Blanc à gauche : `L' U' L`. Blanc derrière : `R U R'`. Un coin est déjà en bas, mais faux ? Tiens-le devant et fais-le d'abord sortir : `R U' R'` si le blanc est devant, et `L' U L` si le blanc est à droite.",
          checks: [
            "Les couleurs autour du côté blanc correspondent aussi.",
            "Ils tournent tout le Skewb vers l'emplacement vide suivant, et gardent le blanc en bas.",
          ],
          help: "Pose deux questions. Où est le blanc ? Ça dit quelle moitié ouvre l'emplacement. Le coin est-il à gauche ou à droite ? Ça dit comment tourner le haut.",
        },
      ],
    },
    skewbLast: {
      title: "Coins jaunes et centres",
      goal: "Tout le monde a résolu un Skewb avec ton aide.",
      rounds: [
        {
          title: "Les coins jaunes",
          task: "Tiens les coins jaunes devant. Tourne le Skewb comme une roue, jusqu'à ce que le coin en haut à gauche ait du jaune sur le dessus, et le coin en bas à droite du jaune sur le côté droit. Puis fais `L R' L' R`, `z2`, `R' L R L'`.",
          checks: [
            "Les coins jaunes restent devant, aussi pendant le demi-tour comme une roue.",
            "À la fin, les quatre coins jaunes montrent du jaune devant. Le centre jaune ne compte pas encore.",
          ],
          help: "Dites-le ensemble à voix haute : quatre mouvements, une roue, et les quatre mouvements à l'envers. Les quatre coins sont mal orientés ? Alors il faut tout faire deux fois. Ça n'a pas marché ? Refaites d'abord le côté blanc.",
        },
        {
          title: "Les centres",
          task: "Amène le centre jaune en haut, avec les coins jaunes devant. Fais `L R L' R'`, `z2`, `R L R' L'`. Tiens ensuite le blanc et le jaune à gauche et à droite, et le centre qui est bon derrière. Refais les mêmes mouvements.",
          checks: [
            "Ils regardent d'abord le centre du haut : a-t-il la couleur des coins de devant ? Sinon, ils retournent le Skewb.",
            "Ils voient que ces mouvements ne changent que des centres. Tous les coins restent bons.",
          ],
          help: "Aucun des derniers centres n'est bon ? Alors faites les mouvements une fois, avec n'importe lequel en haut. Ensuite, un centre est bon, et ils peuvent continuer.",
        },
      ],
    },
    skewbWhole: {
      title: "Un Skewb entier, sans aide",
      goal: "Tout le monde a résolu un Skewb entier, avec ou sans l'aide-mémoire.",
      rounds: [
        {
          title: "Du mélange à la résolution",
          task: "Mélange bien ton Skewb, et résous-le. Regarde ton aide-mémoire quand tu ne sais pas comment continuer.",
          checks: [
            "Ils savent quelle partie vient ensuite.",
            "Demande quels mouvements ils connaissent déjà sans l'aide-mémoire, et réjouis-toi avec eux.",
          ],
          help: "Ne leur prends pas le Skewb des mains. Demande ce qui est déjà fini, et laisse-les trouver cette partie sur l'aide-mémoire.",
        },
      ],
    },
    skewbFastCorners: {
      title: "Les coins jaunes en quatre mouvements",
      goal: "Tout le monde oriente bien tous les coins jaunes avec les mêmes quatre mouvements, une ou deux fois.",
      rounds: [
        {
          title: "Les quatre sont mal orientés",
          task: "Travaillez à deux, avec un Skewb résolu et le blanc en bas. L'un fait `x'`, `B'`, `R U R'`, et tourne un peu tout le Skewb, avec le blanc toujours en bas. L'autre le tient comme il faut, et fait `R U' R' B`. Remettez ensuite le blanc en bas avec `x`. Est-il résolu ?",
          checks: [
            "Avant qu'ils commencent, le côté avec deux autocollants jaunes des coins est à gauche.",
            "Après les quatre mouvements, ils remettent le blanc en bas, et regardent seulement ensuite.",
          ],
          help: "Ils connaissent le début : `R U' R'` met aussi un coin blanc en place. Fais-leur d'abord faire seulement ça. Ajoutez ensuite `B`, la moitié du bas à l'arrière.",
        },
        {
          title: "Deux sont mal orientés",
          task: "Maintenant, l'un fait `x'`, `B'`, `R U R'` deux fois. L'autre cherche les deux coins jaunes sans jaune en haut, tient bien le Skewb, et fait `R U' R' B` et `x` deux fois.",
          checks: [
            "Les deux autocollants jaunes les regardent : un devant à gauche, et un sur le côté droit vers l'arrière.",
            "Après la première fois, les quatre sont mal orientés. Ils voient que c'est normal, et continuent.",
          ],
          help: "Mal tenu ? Le côté blanc est toujours entier. Remettez-le en bas et regardez de nouveau : aucun jaune en haut, c'est une fois. Deux avec du jaune en haut, c'est deux fois.",
        },
      ],
    },
    skewbFastCentres: {
      title: "Les cinq derniers centres",
      goal: "Tout le monde finit les cinq centres avec un ou deux algorithmes.",
      rounds: [
        {
          title: "Trois en ligne",
          task: "Travaillez à deux, avec un Skewb résolu. L'un fait `L R L' R'`, `z2`, `R L R' L'`, et tourne tout le Skewb comme il veut. Maintenant, trois centres en ligne sont mal placés. L'autre tient celui du milieu devant, et en haut celui qui doit aller devant. Puis il fait les mêmes mouvements.",
          checks: [
            "Ils comparent chaque centre avec les coins autour, jusqu'à ce qu'ils aient trouvé les trois.",
            "Ils se demandent : lequel des deux autres va devant ? Celui-là est en haut avant qu'ils commencent.",
          ],
          help: "Le mauvais était en haut ? Alors les trois mêmes centres sont encore mal placés. Rien n'est perdu : ils regardent de nouveau, et refont les mouvements.",
        },
        {
          title: "Quatre sont mal placés",
          task: "Maintenant, l'un fait `R U L U' L' U' R' U` ou `L' U' R' U R U L U'`, et tourne un peu tout le Skewb, avec le blanc toujours en bas. L'autre cherche le seul bon centre des côtés, le tient comme il faut, et le résout avec l'algorithme correspondant.",
          checks: [
            "Ils comptent d'abord les centres mal placés : trois, ou quatre.",
            "Le bon centre est devant, avec le jaune à gauche. Ou il est à droite, avec le jaune derrière.",
          ],
          help: "Après un mélange, ça ne va pas ? Alors faites une fois les mouvements pour trois, avec en haut un centre qui va devant. Ensuite, un centre de plus est bon, et ils regardent de nouveau.",
        },
      ],
    },
    skewbFaster: {
      title: "Un Skewb plus rapide, avec un plan",
      goal: "Tout le monde sait prévoir le début, et connaît sa moyenne de cinq résolutions.",
      rounds: [
        {
          title: "Regarde d'abord, tourne ensuite",
          task: "Mélange ton Skewb. Regarde-le pendant 15 secondes, et dis comment le premier coin blanc va à sa place. Fais-le ensuite sans pause, et arrête-toi. Fais-le cinq fois, avec un nouveau mélange à chaque fois. Qui arrive à prévoir deux coins ?",
          checks: [
            "Ils cherchent d'abord un coin blanc qui va déjà bien à côté du centre blanc.",
            "Pendant que leurs mains placent un coin, leurs yeux cherchent le suivant.",
          ],
          help: "Fais-les tourner plus lentement, mais sans s'arrêter. Des mains lentes laissent aux yeux le temps de chercher le coin suivant.",
        },
        {
          title: "Cinq résolutions",
          task: "Résous ton Skewb cinq fois, et note chaque temps. Laisse de côté le meilleur et le moins bon. La moyenne des trois autres est ton Ao5. Le chronomètre de l'application le fait pour toi.",
          checks: [
            "Ils passent lentement d'une partie à la suivante, sans s'arrêter. Ça fait gagner plus de temps que des mains rapides.",
            "Ils veulent battre leur propre moyenne, et pas les autres.",
          ],
          help: "Demande où ils s'arrêtent le plus longtemps. Fais-leur ensuite travailler seulement cette partie quelques fois, avant la résolution suivante.",
        },
      ],
    },
    square1Meet: {
      title: "Découvrir le Square-1",
      goal: "Tout le monde connaît les pièces, et sait lire et faire un mouvement.",
      rounds: [
        {
          title: "Les pièces",
          task: "Tiens ton Square-1 avec le jaune en haut, et la petite partie de l'étage du milieu devant à gauche. Trouve un coin et une arête. Combien de coins a l'étage du haut ? Et combien d'arêtes ?",
          checks: [
            "Ils le tiennent comme il faut : le jaune en haut, et la petite partie devant à gauche.",
            "Ils distinguent les pièces : un coin est aussi large que deux arêtes.",
          ],
          help: "Pose ton doigt sur la coupe, et montre les deux moitiés de l'étage du milieu. Celle de gauche ne bouge jamais : elle leur dit donc toujours comment tenir le puzzle.",
        },
        {
          title: "Les mouvements",
          task: "Fais `/ (3,0) /` lentement, et dis chaque mouvement à voix haute. Puis reviens en arrière : `/ (-3,0) /`. Est-il de nouveau résolu ? Fais maintenant `/ (6,0)` trois fois, et regarde l'étage du milieu.",
          checks: [
            "Le premier nombre tourne l'étage du haut, et le deuxième celui du bas.",
            "Personne ne force. Si `/` est bloqué, un coin est sur le chemin.",
          ],
          help: "Fais-les compter sur le puzzle : une arête a une largeur de un, un coin de deux, et les deux ensemble font un quart de tour. Pour l'étage du bas, ils basculent le puzzle vers l'arrière et le regardent d'en bas.",
        },
      ],
    },
    square1Shape: {
      title: "De n'importe quelle forme au cube",
      goal: "Tout le monde sait redonner la forme d'un cube à un Square-1 mélangé.",
      rounds: [
        {
          title: "L'étoile",
          task: "Mélange la forme de ton Square-1. Amène trois coins côte à côte, et tiens-les en haut à gauche. Tourne ensuite seulement l'étage du bas et fais `/`, jusqu'à ce que trois coins soient côte à côte là aussi. Fais-les monter, et tu as une étoile.",
          checks: [
            "Ils ne regardent que la forme, et pas les couleurs.",
            "Les trois coins du haut restent à gauche de la coupe.",
          ],
          help: "Demande où trois coins sont côte à côte. S'il n'y en a nulle part, on tourne un peu les étages, on fait `/`, et on regarde de nouveau. Ici, rien ne peut mal se passer, alors laisse-les essayer.",
        },
        {
          title: "La forme d'un cube",
          task: "Compte les arêtes entre les deux coins de l'étage du bas, par le chemin le plus court. Trouve ce nombre sur ton aide-mémoire, tiens l'étage du bas comme là, et fais les mouvements.",
          checks: [
            "Ils comptent par le chemin le plus court, donc jamais plus de 4.",
            "L'étage du bas est exactement comme sur le dessin avant de commencer.",
          ],
          help: "L'un lit les mouvements à voix haute, et l'autre tourne. Ça a raté ? Alors on refait une étoile. C'est un bon entraînement, et la deuxième fois va beaucoup plus vite.",
        },
      ],
    },
    square1White: {
      title: "Le blanc en bas, le jaune en haut",
      goal: "Tout le monde sait faire descendre toutes les pièces blanches, et le cube garde sa forme.",
      rounds: [
        {
          title: "Les coins blancs",
          task: "Tourne deux coins blancs du haut vers la moitié droite, et deux coins jaunes du bas vers la moitié droite. Puis fais `(1,0) / (-1,0)`. Continue jusqu'à ce que tous les coins blancs soient en bas.",
          checks: [
            "Ils n'oublient jamais le petit tour `(1,0)` avant le premier `/`.",
            "Entre les deux, ils ne tournent les étages que par quarts de tour (3) ou demi-tours (6).",
          ],
          help: "La forme est cassée ? Alors il manquait le petit tour. Un `/` de plus, et le cube est revenu. Commencez ensuite par `(1,0)`.",
        },
        {
          title: "Les arêtes blanches",
          task: "Tiens une arête blanche en haut à droite, et une jaune en bas devant. Puis fais `(0,-1) / (1,-2) / (0,3)`, `/`, `(0,-3) / (-1,2) / (0,1)`. Continue jusqu'à ce que tout le bas soit blanc.",
          checks: [
            "Le cube est bien droit avant le premier mouvement.",
            "Ils cherchent d'abord le chemin rapide : deux arêtes blanches face à face en haut, et deux jaunes en bas.",
          ],
          help: "La deuxième moitié est la première à l'envers. Fais-le-leur dire : l'aller, un slash, et le retour.",
        },
      ],
    },
    square1Last: {
      title: "Les places finales",
      goal: "Tout le monde a résolu un Square-1 avec ton aide.",
      rounds: [
        {
          title: "Les coins",
          task: "Cherche deux coins avec la même couleur sur leur côté, et tiens-les derrière. Les deux autres du haut sont faux ? Alors fais `/ (3,-3) / (3,0) / (-3,0) / (0,3) / (-3,0) / (3,0)`. C'est en bas ? Alors `/ (3,-3) / (0,-3) / (0,3) / (-3,0) / (0,3) / (0,-3)`.",
          checks: [
            "Ils regardent les quatre côtés d'un étage avant de commencer.",
            "Ils ne tournent que par quarts de tour : la forme redevient donc toujours un cube à la fin.",
          ],
          help: "Aucun coin ne va avec son voisin ? Alors on fait les mouvements une fois, de n'importe quel côté, et on regarde de nouveau. Si quelqu'un se perd, on refait descendre les pièces blanches et on recommence cette partie.",
        },
        {
          title: "Les arêtes et le milieu",
          task: "Finis d'abord l'étage du bas, puis celui du haut : `(1,-3) / (0,3) / (-1,-1) / (1,-2) / (-1,3)`. Il ne reste que deux arêtes en haut ? Alors prends les longs mouvements sur ton aide-mémoire. À la fin, remets le milieu bien droit : `/ (6,0)` trois fois.",
          checks: [
            "Les deux arêtes qui changent de place sont devant et à droite, en haut et en bas.",
            "Ils font les longs mouvements avec quelqu'un qui les lit à voix haute.",
          ],
          help: "Les longs mouvements arrivent environ une fois sur deux. Ce n'est pas une erreur de leur part, alors dis-le avant qu'ils commencent. Au milieu, la forme disparaît, et elle revient.",
        },
      ],
    },
    square1Whole: {
      title: "Un Square-1 entier, sans aide",
      goal: "Tout le monde a résolu un Square-1 entier, avec ou sans l'aide-mémoire.",
      rounds: [
        {
          title: "Du mélange à la résolution",
          task: "Mélange bien ton Square-1, et résous-le. Regarde ton aide-mémoire quand tu ne sais pas comment continuer.",
          checks: [
            "Ils savent quelle partie vient ensuite.",
            "Demande quels mouvements ils connaissent déjà sans l'aide-mémoire, et réjouis-toi avec eux.",
          ],
          help: "Ne leur prends pas le Square-1 des mains. Demande ce qui est déjà fini, et laisse-les trouver cette partie sur l'aide-mémoire.",
        },
      ],
    },
    square1FastCorners: {
      title: "Arêtes blanches et tous les coins",
      goal: "Tout le monde regarde les deux étages à la fois, et résout tous les coins avec un seul algorithme.",
      rounds: [
        {
          title: "Deux arêtes blanches à la fois",
          task: "Commence avec un Square-1 résolu, et fais `(0,-1) / (3,0) / (1,1) / (-3,0) / (-1,0)`. Maintenant, deux arêtes blanches sont côte à côte en haut. Fais descendre les deux avec `(1,0) / (3,0) / (-1,-1) / (-3,0) / (0,1)`. Recommence, jusqu'à ne plus avoir besoin de l'aide-mémoire.",
          checks: [
            "En haut, les arêtes blanches sont devant et à gauche. En bas, les jaunes sont devant et à droite.",
            "Ils font la différence : côte à côte, ou face à face. Ils choisissent les mouvements seulement ensuite.",
          ],
          help: "Après un mélange, il y a trois ou quatre arêtes blanches en haut ? Alors faites d'abord `(1,0) / (-1,-1) / (0,1)`, avec deux arêtes face à face devant et derrière. Puis regardez de nouveau.",
        },
        {
          title: "Tous les coins",
          task: "Travaillez à deux, avec un Square-1 résolu. L'un fait l'un des quatre algorithmes des coins de l'aide-mémoire, et donne le puzzle à l'autre. Celui-ci compte les paires des deux étages, trouve l'algorithme, et le refait. Et c'est résolu.",
          checks: [
            "Ils comptent les paires en haut et en bas, avant de tourner quoi que ce soit.",
            "Une paire dans les deux étages : les deux sont derrière. Une paire dans un seul étage : elle est à gauche.",
          ],
          help: "Fais-leur poser un doigt sur un côté après l'autre, et comparer les deux coins qui y sont. Les quatre algorithmes commencent par `(1,0)` et finissent par `(-1,0)` : seul le milieu est nouveau.",
        },
      ],
    },
    square1FastEdges: {
      title: "Toutes les arêtes",
      goal: "Tout le monde finit les arêtes avec un ou deux algorithmes, et a essayé le long.",
      rounds: [
        {
          title: "Compter, puis choisir",
          task: "Travaillez à deux, avec un Square-1 résolu. L'un fait `(1,-3) / (0,3) / (-1,-1) / (1,-2) / (-1,3)` ou `(1,0) / (5,-1) / (-5,1) / (5,0)`, et tourne un peu les étages. L'autre compte les arêtes mal placées, les tient comme il faut, et le résout avec l'algorithme correspondant.",
          checks: [
            "Ils tournent chaque étage jusqu'à ce que ses coins aillent bien, et comptent seulement ensuite.",
            "Deux voisines sont devant et à droite. Deux arêtes face à face sont devant et derrière.",
          ],
          help: "Fais-le-leur dire à voix haute, d'abord pour l'étage du haut, puis pour celui du bas : deux voisines, deux face à face, ou trois. Pour tout le reste, ils échangent une fois deux voisines, et recomptent.",
        },
        {
          title: "Le long algorithme",
          task: "Commence avec un Square-1 résolu, et fais les longs mouvements de la parité de ton aide-mémoire, une partie après l'autre. Maintenant, deux arêtes du haut ont changé de place. Refais les mêmes mouvements, et il est de nouveau résolu.",
          checks: [
            "L'un lit une partie à voix haute, et l'autre tourne. Puis ils échangent.",
            "Ils regardent la forme après chaque partie. À la fin, c'est de nouveau un cube.",
          ],
          help: "Personne ne doit le savoir par cœur aujourd'hui. Fais-leur apprendre seulement la première partie, et lire le reste. La prochaine fois, ce sera la partie suivante.",
        },
      ],
    },
    square1Faster: {
      title: "Un Square-1 plus rapide, avec un plan",
      goal: "Tout le monde sait prévoir le début, et connaît sa moyenne de cinq résolutions.",
      rounds: [
        {
          title: "Regarde d'abord, tourne ensuite",
          task: "Mélange ton Square-1. Regarde-le pendant 15 secondes, trouve trois coins côte à côte, et dis tes premiers mouvements vers l'étoile. Fais ensuite l'étoile sans pause, et arrête-toi. Fais-le cinq fois, avec un nouveau mélange à chaque fois.",
          checks: [
            "Ils connaissent leurs premiers mouvements avant de tourner quoi que ce soit.",
            "Ils font ensemble le dernier tour d'un algorithme et le premier du suivant : `(0,1)` et `(1,0)` deviennent `(1,1)`.",
          ],
          help: "Fais-leur prévoir seulement jusqu'au premier `/`, et plus tard un de plus. Un plan court qu'on retient vaut mieux qu'un long qu'on oublie.",
        },
        {
          title: "Cinq résolutions",
          task: "Résous ton Square-1 cinq fois, et note chaque temps. Laisse de côté le meilleur et le moins bon. La moyenne des trois autres est ton Ao5. Le chronomètre de l'application le fait pour toi.",
          checks: [
            "Ils passent lentement d'une partie à la suivante, sans s'arrêter. Ça fait gagner plus de temps que des mains rapides.",
            "Ils veulent battre leur propre moyenne, et pas les autres.",
          ],
          help: "Pas assez de temps pour cinq ? Trois suffisent aussi, et c'est le temps du milieu qui compte. Demande où ils s'arrêtent le plus longtemps, et fais-leur travailler seulement cette partie.",
        },
      ],
    },
    ...minxSessions,
  },
};
