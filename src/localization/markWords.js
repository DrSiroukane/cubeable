// Finds the words of a text that need attention: the names of the colours, and the
// words that a beginner has to learn. What is between backticks are moves, and what is
// between braces is the letter of a sticker.

// The colours of a Megaminx come first, as "light green" would only be green otherwise. Its
// grey is not one of them: elsewhere, grey is what does not matter.
// Each list has every form of a word. In Arabic other words are joined to it.
const WORDS = {
  en: {
    colours: {
      lightGreen: "light green",
      lightBlue: "light blue",
      pink: "pink",
      cream: "cream",
      purple: "purple",
      white: "white",
      yellow: "yellow",
      green: "(?:dark )?green",
      blue: "(?:dark )?blue",
      orange: "orange",
      red: "red",
    },
    keyWords: {
      centre: "(?:edge |corner )?centres?",
      edge: "(?:half |middle )?edges?|wings?",
      corner: "corners?",
      layer: "layers?",
      sticker: "stickers?",
      piece: "pieces?",
    },
  },
  fr: {
    colours: {
      lightGreen: "vert clair",
      lightBlue: "bleu clair",
      pink: "roses?",
      cream: "crème",
      purple: "violet(?:te)?s?",
      white: "blanc(?:he)?s?",
      yellow: "jaunes?",
      green: "vert foncé|verte?s?",
      blue: "bleu foncé|bleue?s?",
      orange: "oranges?",
      red: "rouges?",
    },
    keyWords: {
      centre: "centres?(?: d['’]arête| de coin)?",
      edge: "(?:demi-)?arêtes?(?: du milieu)?|wings?|ailes?",
      corner: "coins?",
      layer: "(?:étage|couche)s?",
      sticker: "autocollants?",
      piece: "pièces?",
    },
  },
  ar: {
    before: "(?:[وف]?(?:لل|[بكل]?(?:ال)?))",
    after: "[\\p{L}\\p{M}]*",
    colours: {
      lightGreen: "أخضر (?:ال)?فاتح|خضراء (?:ال)?فاتح",
      lightBlue: "أزرق (?:ال)?فاتح|زرقاء (?:ال)?فاتح",
      pink: "وردي",
      cream: "كريمي",
      purple: "بنفسجي",
      white: "أبيض|بيضا",
      yellow: "أصفر|صفرا",
      green: "أخضر (?:ال)?غامق|خضراء (?:ال)?غامق|أخضر|خضرا",
      blue: "أزرق (?:ال)?غامق|زرقاء (?:ال)?غامق|أزرق|زرقا",
      orange: "برتقالي",
      red: "أحمر|حمرا",
    },
    keyWords: {
      centre: "مراكز الزوايا|مراكز الحواف|مركز زاوية|مركز حافة|مركز|مراكز",
      edge: "نصف حافة|أنصاف الحواف|حوافّ الوسط|أجنحة|جناح|حافة|حافت|حواف",
      corner: "زاوية|زاويت|زوايا",
      layer: "طبقة|طبقت|طبقات",
      sticker: "ملصق",
      piece: "قطعة|قطعت|قطع",
    },
  },
};

const makeMarks = ({ before = "", after = "", colours, keyWords }) => ({
  isColour: (name) => name in colours,
  pattern: new RegExp(
    `(?<![\\p{L}\\p{M}])${before}(?:${Object.entries({
      ...colours,
      ...keyWords,
    })
      .map(([name, forms]) => `(?<${name}>${forms})`)
      .join("|")})${after}(?![\\p{L}\\p{M}])`,
    "giu"
  ),
});

export const MARKS = Object.fromEntries(
  Object.entries(WORDS).map(([language, words]) => [
    language,
    { language, ...makeMarks(words) },
  ])
);

const markPart = (part, { pattern, isColour }, seen) => {
  const parts = [];
  let end = 0;
  for (const match of part.matchAll(pattern)) {
    const name = Object.keys(match.groups).find((key) => match.groups[key]);
    const colour = isColour(name) ? name : undefined;
    // Bold words everywhere would not help anyone.
    if (!colour && (!seen || seen.has(name))) continue;
    seen?.add(name);
    parts.push(
      { text: part.slice(end, match.index) },
      { text: match[0], colour, isKeyWord: !colour }
    );
    end = match.index + match[0].length;
  }
  return [...parts, { text: part.slice(end) }].filter(({ text }) => text);
};

// Every second part was between braces.
const markLetters = (text, marks, seen) =>
  text
    .split(/[{}]/)
    .flatMap((part, index) =>
      index % 2 === 1
        ? [{ text: part, isLetter: true }]
        : markPart(part, marks, seen)
    );

// Gives the parts of a text. A key word is only marked if it is not in "seen", and
// not at all without that.
export const markWords = (text, marks, seen) =>
  text
    .split("`")
    .flatMap((part, index) =>
      index % 2 === 1
        ? [{ text: part, isMoves: true }]
        : markLetters(part, marks, seen)
    );

// The same for all the paragraphs of a step, so that each key word is only marked
// where it comes first.
export const markParagraphs = (paragraphs, marks) => {
  const seen = new Set();
  return paragraphs.map((text) => markWords(text, marks, seen));
};
