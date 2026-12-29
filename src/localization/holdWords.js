// The texts about solving blindfolded are written for yellow on top and green in front. For
// who holds the cube in another way, the names of the colours are exchanged.

// Every form that a colour has in the texts, in the same order for each colour.
const FORMS = {
  en: {
    U: ["yellow"],
    D: ["white"],
    F: ["green"],
    B: ["blue"],
    R: ["orange"],
    L: ["red"],
  },
  // For one and for several: masculine, feminine, masculine, feminine.
  fr: {
    U: ["jaune", "jaune", "jaunes", "jaunes"],
    D: ["blanc", "blanche", "blancs", "blanches"],
    F: ["vert", "verte", "verts", "vertes"],
    B: ["bleu", "bleue", "bleus", "bleues"],
    R: ["orange", "orange", "orange", "orange"],
    L: ["rouge", "rouge", "rouges", "rouges"],
  },
  // Masculine and feminine, both forms for two, and the one of "orange" as an object.
  ar: {
    U: ["أصفر", "صفراء", "أصفران", "أصفرين", "أصفر"],
    D: ["أبيض", "بيضاء", "أبيضان", "أبيضين", "أبيض"],
    F: ["أخضر", "خضراء", "أخضران", "أخضرين", "أخضر"],
    B: ["أزرق", "زرقاء", "أزرقان", "أزرقين", "أزرق"],
    R: ["برتقالي", "برتقالية", "برتقاليان", "برتقاليين", "برتقاليًا"],
    L: ["أحمر", "حمراء", "أحمران", "أحمرين", "أحمر"],
  },
};

// Some words in French are the same for both genders, but not those that can take their
// place. So the texts have this sign, which nobody sees, after the feminine ones.
export const FEMININE = "\u2060";

// The small word before a colour can depend on it: "a green", but "an orange".
const BEFORE = {
  en: "an? ",
  fr: "(?:(?:de|à) l|[ld])['’]|(?:le|du|au|de) ",
  ar: "[وف]?(?:لل|[بكل]?(?:ال)?)",
};

const ELISIONS = {
  "le ": "l’",
  "du ": "de l’",
  "au ": "à l’",
  "de ": "d’",
};

const CHANGE_BEFORE = {
  en: (before, isOrange) =>
    before ? `${before[0]}${isOrange ? "n " : " "}` : "",
  fr: (before, isOrange) => {
    const usual = before.toLowerCase().replace("'", "’");
    const changed = isOrange
      ? ELISIONS[usual]
      : Object.keys(ELISIONS).find((full) => ELISIONS[full] === usual);
    if (!changed) return before;
    return before[0] === usual[0]
      ? changed
      : changed[0].toUpperCase() + changed.slice(1);
  },
  ar: (before) => before,
};

const makePattern = (language) => {
  const forms = [...new Set(Object.values(FORMS[language]).flat())].sort(
    (one, other) => other.length - one.length
  );
  return new RegExp(
    `(?<![\\p{L}\\p{M}])(${BEFORE[language]})?(${forms.join("|")})` +
      `(${FEMININE})?(?![\\p{L}\\p{M}])`,
    "giu"
  );
};

const PATTERNS = Object.fromEntries(
  Object.keys(FORMS).map((language) => [language, makePattern(language)])
);

// colours: the colour on each side, such as { U: "D", ... } with white on top.
export const changeColours = (text, colours, language) => {
  const all = FORMS[language];
  return text.replace(
    PATTERNS[language],
    (_, before = "", word, isFeminine) => {
      const lower = word.toLowerCase();
      const old = Object.keys(all).find((colour) =>
        all[colour].includes(lower)
      );
      const index = all[old].indexOf(lower) + (isFeminine ? 1 : 0);
      const next = all[colours[old]][index];
      const isBig = word[0] !== lower[0];
      return (
        CHANGE_BEFORE[language](before, colours[old] === "R") +
        (isBig ? next[0].toUpperCase() + next.slice(1) : next)
      );
    }
  );
};
