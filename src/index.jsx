import React from "react";
import { createRoot } from "react-dom/client";
import "@fontsource/roboto/300.css";
import "@fontsource/roboto/400.css";
import "@fontsource/roboto/500.css";
import "@fontsource/roboto/700.css";
import "./ui/appearance.css";
import App from "./App";
import AppearanceProvider from "./ui/AppearanceProvider";
import { CrashGuard, WordsFailed } from "./ui/AppFailed";
import LanguageProvider from "./localization/LanguageProvider";
import { listenForInstall } from "./features/home/install";
import { protectFirstProgress } from "./features/backup/protect";
import { keepForOffline } from "./offline/offline";
import { listenForLinks, openPlaceOfLink } from "./addresses";
import { preloadScreens } from "./screens";
import { acceptChallengeOfLink } from "./features/timer/challenge";

listenForInstall();
acceptChallengeOfLink();
openPlaceOfLink();
listenForLinks();

const root = createRoot(document.getElementById("react-container"));
root.render(
  <React.StrictMode>
    <AppearanceProvider>
      <CrashGuard>
        <LanguageProvider whenFailed={<WordsFailed />}>
          <App />
        </LanguageProvider>
      </CrashGuard>
    </AppearanceProvider>
  </React.StrictMode>
);

// Later, so that the first visit is not slower.
const loadTheRest = async () => {
  protectFirstProgress();
  await preloadScreens();
  if (import.meta.env.PROD) await keepForOffline();
};
window.addEventListener("load", loadTheRest, { once: true });
