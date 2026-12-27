import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { PAGES, getPicture, makePage } from "../../scripts/pagesPlugin";
import { isNeeded } from "../../scripts/offlinePlugin";
import { PUZZLES } from "../lessons/lessons";
import { TOPICS } from "../lessons/topics";
import { PAGE_WORDS } from "../localization/pageWords";
import { TOPIC_WORDS } from "../localization/topicWords";
import { LANGUAGES } from "../localization/words";

const template = readFileSync("index.html", "utf8");
const assets = [
  "index-1.js",
  "en-1.js",
  "fr-1.js",
  "ar-1.js",
  "rightToLeft-1.js",
];
const make = (language, topic) =>
  makePage(template, { base: "/cube/", language, topic, assets });

// Runs the script of the page, like a browser that comes to this address.
const visit = (pathname, languages, saved = null) => {
  const links = [];
  const root = { dataset: {} };
  const text = {};
  const document = {
    documentElement: root,
    querySelector: () => text,
    createElement: () => ({}),
    head: { append: (link) => links.push(link.href) },
  };
  const [, code] = make("en").match(/<script>(\(\(pages[^]*?)<\/script>/);
  new Function("document", "localStorage", "location", "navigator", code)(
    document,
    { getItem: () => saved && JSON.stringify({ language: saved }) },
    { pathname },
    { languages }
  );
  return { language: root.lang, dir: root.dir, text: text.textContent, links };
};

describe("the page of each puzzle and tool", () => {
  const topics = Object.keys(TOPICS);

  it("is about something that the app has", () => {
    const puzzles = Object.values(TOPICS).flatMap(({ puzzle }) => puzzle ?? []);
    expect(PUZZLES).toEqual(expect.arrayContaining(puzzles));
  });

  it("has words in every language, short enough for a list of results", () => {
    expect(Object.keys(TOPIC_WORDS)).toEqual(Object.keys(LANGUAGES));
    for (const words of Object.values(TOPIC_WORDS)) {
      expect(Object.keys(words)).toEqual(topics);
      const titles = Object.values(words).map(({ title }) => title);
      expect(new Set(titles).size).toBe(topics.length);
      for (const { title, description } of Object.values(words)) {
        expect(title.length).toBeLessThanOrEqual(65);
        expect(description.length).toBeLessThanOrEqual(160);
        expect(title + description).not.toMatch(/["<>&]/);
      }
    }
  });

  it("has a picture", () => {
    for (const page of PAGES) {
      expect(existsSync(`public/${getPicture(page)}`)).toBe(true);
    }
  });

  it("leads to the other languages and puzzles, also without the app", () => {
    const { title, description } = TOPIC_WORDS.fr.skewb;
    const page = make("fr", "skewb");
    expect(page).toContain(`<title>${title}</title>`);
    expect(page).toContain(`content="${description}"`);
    expect(page).toContain(`<h1>${title}</h1>`);
    expect(page).toContain('<a href="/cube/fr/pyraminx/">');
    expect(page).toContain('<a href="/cube/fr/">');
    expect(page).not.toContain('<a href="/cube/fr/skewb/">');
    expect(page).toContain(
      'hreflang="ar" href="https://drsiroukane.github.io/cube/ar/skewb/"'
    );
    expect(page).toContain("/cube/share-skewb.png");
    expect(make("ar", "timer")).toContain("/cube/share-ar.png");
  });

  it("starts in the language of the address", () => {
    expect(visit("/cube/ar/skewb/", ["en-GB"]).language).toBe("ar");
    expect(visit("/cube/skewb/", ["fr-FR"]).language).toBe("fr");
  });
});

describe("the page of each language", () => {
  it("has words for all of them", () => {
    expect(Object.keys(PAGE_WORDS)).toEqual(Object.keys(LANGUAGES));
  });

  it("says what the app is, and where the other languages are", () => {
    for (const [language, { title, description }] of Object.entries(
      PAGE_WORDS
    )) {
      const page = make(language);
      expect(page).toContain(`<html lang="${language}"`);
      expect(page).toContain(`<title>${title}</title>`);
      expect(page).toContain(`content="${description}"`);
      expect(page).toContain(`/cube/share-${language}.png`);
      expect(page).toContain(
        'hreflang="ar" href="https://drsiroukane.github.io/cube/ar/"'
      );
    }
  });

  it("starts in the language of the address or of the browser", () => {
    expect(visit("/cube/", ["de-DE", "fr-FR"])).toMatchObject({
      language: "fr",
      text: PAGE_WORDS.fr.short,
      links: ["/cube/assets/fr-1.js"],
    });
    expect(visit("/cube/ar/", ["en-GB"])).toMatchObject({
      language: "ar",
      dir: "rtl",
      links: ["/cube/assets/ar-1.js", "/cube/assets/rightToLeft-1.js"],
    });
    // What somebody chose always wins.
    expect(visit("/cube/ar/", ["en-GB"], "fr").language).toBe("fr");
    expect(visit("/cube/", ["de-DE"]).language).toBe("en");
  });

  it("is not kept for offline use, where the first page is enough", () => {
    expect(isNeeded("fr/index.html")).toBe(false);
    expect(isNeeded("share-fr.png")).toBe(false);
    expect(isNeeded("assets/index-1.js")).toBe(true);
  });
});
