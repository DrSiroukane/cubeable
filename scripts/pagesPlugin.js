// Makes one page for each language, and in each language one for every puzzle and tool,
// with what search engines and shared links need. They are all the same app: / speaks the
// language of the browser, /fr/ French, and /fr/skewb/ begins with the Skewb.
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { TOPICS } from "../src/lessons/topics.js";
import { NAME, PAGE_WORDS } from "../src/localization/pageWords.js";
import { TOPIC_WORDS } from "../src/localization/topicWords.js";

const SITE = "https://drsiroukane.github.io";
const LANGUAGES = Object.keys(PAGE_WORDS);
const RIGHT_TO_LEFT = ["ar"];

// topic: one of TOPICS, or nothing for the main page.
export const PAGES = LANGUAGES.flatMap((language) =>
  [undefined, ...Object.keys(TOPICS)].map((topic) => ({ language, topic }))
);

const getFolder = ({ language, topic }) =>
  [...(language === "en" ? [] : [language]), ...(topic ? [topic] : [])]
    .map((part) => `${part}/`)
    .join("");

const getUrl = (base, page) => `${SITE}${base}${getFolder(page)}`;

const getWords = ({ language, topic }) =>
  topic ? TOPIC_WORDS[language][topic] : PAGE_WORDS[language];

// A picture of the puzzle has only its name, which is the same in every language.
const WITHOUT_PICTURE = [undefined, "blindfolded", "solver", "timer"];

export const getPicture = ({ language, topic }) =>
  `share-${WITHOUT_PICTURE.includes(topic) ? language : topic}.png`;

const makeHead = (base, { language, topic }) => {
  const { title, description } = getWords({ language, topic });
  const url = getUrl(base, { language, topic });
  const picture = `${SITE}${base}${getPicture({ language, topic })}`;
  const about = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: NAME,
    description,
    url,
    inLanguage: topic ? language : LANGUAGES,
    applicationCategory: "EducationalApplication",
    operatingSystem: "Any",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: 0, priceCurrency: "EUR" },
  };
  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<link rel="canonical" href="${url}" />`,
    // The title is for the app, when somebody chooses another language.
    ...LANGUAGES.map((other) => {
      const page = { language: other, topic };
      return `<link rel="alternate" hreflang="${other}" href="${getUrl(base, page)}" title="${getWords(page).title}" />`;
    }),
    `<link rel="alternate" hreflang="x-default" href="${getUrl(base, { language: "en", topic })}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${NAME}" />`,
    `<meta property="og:locale" content="${language}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${picture}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<script type="application/ld+json">${JSON.stringify(about)}</script>`,
  ].join("\n    ");
};

// For search engines that do not run the app, and with JavaScript switched off.
const makeText = (base, { language, topic }) => {
  const { title, description } = getWords({ language, topic });
  const links = PAGES.filter(
    (page) => page.language === language && page.topic !== topic
  ).map(
    (page) =>
      `<li><a href="${base}${getFolder(page)}">${getWords(page).title}</a></li>`
  );
  return [
    `<h1>${title}</h1>`,
    `<p>${description}</p>`,
    `<p>${PAGE_WORDS[language].needsJavaScript}</p>`,
    `<ul>${links.join("")}</ul>`,
  ].join("\n      ");
};

// Runs in the browser, before the app is there: says what this is in the right language,
// and already asks for the words, which would otherwise wait for the app. It chooses the
// language like getLanguage in src/localization/words.js.
const start = (pages) => {
  let saved;
  try {
    saved = JSON.parse(localStorage.getItem("rubiks-cube-language"))?.language;
  } catch {
    // Then it is the language of the page or of the browser.
  }
  const codes = [saved, ...location.pathname.split("/")].concat(
    navigator.languages.map((code) => code.slice(0, 2).toLowerCase())
  );
  const language = codes.find((code) => Object.hasOwn(pages, code)) ?? "en";
  const { title, short, isRightToLeft, files } = pages[language];
  document.documentElement.lang = language;
  document.documentElement.dir = isRightToLeft ? "rtl" : "ltr";
  document.title = title;
  document.querySelector("#loading p").textContent = short;
  for (const href of files) {
    const link = document.createElement("link");
    Object.assign(link, { rel: "modulepreload", href });
    document.head.append(link);
  }
};

const makeStart = (base, topic, assets) => {
  const find = (name) =>
    assets
      .filter((file) => file.startsWith(`${name}-`) && file.endsWith(".js"))
      .map((file) => `${base}assets/${file}`);
  const pages = LANGUAGES.map((language) => {
    const isRightToLeft = RIGHT_TO_LEFT.includes(language);
    const files = [language, ...(isRightToLeft ? ["rightToLeft"] : [])];
    const { title } = getWords({ language, topic });
    const { short } = PAGE_WORDS[language];
    return [
      language,
      { title, short, isRightToLeft, files: files.flatMap(find) },
    ];
  });
  return `<script>(${start})(${JSON.stringify(Object.fromEntries(pages))});</script>`;
};

const HEAD = "<!-- The words of the page: scripts/pagesPlugin.js -->";
const TEXT = "<!-- What this is, without the app: scripts/pagesPlugin.js -->";
const START = "<!-- The language: scripts/pagesPlugin.js -->";

export const makePage = (template, { base, language, topic, assets }) => {
  const dir = RIGHT_TO_LEFT.includes(language) ? ' dir="rtl"' : "";
  return template
    .replace('<html lang="en">', `<html lang="${language}"${dir}>`)
    .replace(HEAD, () => makeHead(base, { language, topic }))
    .replace(TEXT, () => makeText(base, { language, topic }))
    .replace(START, () => makeStart(base, topic, assets));
};

const makeSitemap = (base) =>
  [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...PAGES.map((page) => `  <url><loc>${getUrl(base, page)}</loc></url>`),
    "</urlset>",
    "",
  ].join("\n");

export const pagesPlugin = () => {
  let base;
  let isBuild;
  return {
    name: "pages",
    configResolved: (config) => {
      base = config.base;
      isBuild = config.command === "build";
    },
    transformIndexHtml: (template) =>
      isBuild
        ? template
        : makePage(template, { base, language: "en", assets: [] }),
    // Must come before offlinePlugin, which keeps the first page.
    writeBundle: ({ dir }) => {
      const template = readFileSync(join(dir, "index.html"), "utf8");
      const assets = readdirSync(join(dir, "assets"));
      for (const page of PAGES) {
        const folder = join(dir, getFolder(page));
        mkdirSync(folder, { recursive: true });
        writeFileSync(
          join(folder, "index.html"),
          makePage(template, { base, assets, ...page })
        );
      }
      writeFileSync(join(dir, "sitemap.xml"), makeSitemap(base));
    },
  };
};
