import { Fragment, useEffect, useState, useSyncExternalStore } from "react";
import { CacheProvider } from "@emotion/react";
import { ThemeProvider } from "@mui/material";
import {
  LANGUAGES,
  getLanguage,
  loadWords,
  subscribeToLanguage,
} from "./words";
import { PAGE_WORDS } from "./pageWords";
import { getTopic } from "../lessons/topics";

const addDirection = (theme) => ({ ...theme, direction: "rtl" });

// The page of a puzzle has its titles in the links to its other languages.
const getTitle = (language) => {
  const link = document.querySelector(`link[hreflang="${language}"]`);
  return (getTopic() && link?.title) || PAGE_WORDS[language].title;
};

const load = async (language) => {
  const { isRightToLeft } = LANGUAGES[language];
  const [styles] = await Promise.all([
    isRightToLeft ? import("../ui/rightToLeft") : null,
    loadWords(language),
  ]);
  document.title = getTitle(language);
  document.documentElement.lang = language;
  document.documentElement.dir = isRightToLeft ? "rtl" : "ltr";
  return { language, cache: styles?.rightToLeftStyles };
};

// Shows nothing until the words are there. When the language changes, everything
// is made again with the new words. whenFailed: if the first words did not come.
const LanguageProvider = ({ whenFailed = null, children }) => {
  const language = useSyncExternalStore(subscribeToLanguage, getLanguage);
  const [loaded, setLoaded] = useState(null);
  const [hasFailed, setHasFailed] = useState(false);

  useEffect(() => {
    let isCurrent = true;
    load(language)
      .then((result) => isCurrent && setLoaded(result))
      .catch((error) => {
        console.error("Failed to load the words:", error);
        if (isCurrent) setHasFailed(true);
      });
    return () => {
      isCurrent = false;
    };
  }, [language]);

  // The way back may lead from the page of a tool to the main page.
  useEffect(() => {
    const showTitle = () => {
      document.title = getTitle(language);
    };
    window.addEventListener("popstate", showTitle);
    return () => window.removeEventListener("popstate", showTitle);
  }, [language]);

  if (!loaded) return hasFailed ? whenFailed : null;
  if (!loaded.cache) {
    return <Fragment key={loaded.language}>{children}</Fragment>;
  }
  return (
    <CacheProvider key={loaded.language} value={loaded.cache}>
      <ThemeProvider theme={addDirection}>{children}</ThemeProvider>
    </CacheProvider>
  );
};

export default LanguageProvider;
