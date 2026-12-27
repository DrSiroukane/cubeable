// Where somebody can write what is unclear: a Google Form, which needs no account and
// hides the address of its owner. This is its link with "PLACE" as the answer to where
// it was, which the app fills in. Without a link, the app does not offer it. See
// docs/feedback.md.
import packageJson from "../../../package.json";
import { getLanguage } from "../../localization/words";

const FORM =
  "https://docs.google.com/forms/d/e/1FAIpQLSfDqY-c_JonuuXH6P94pQwnVLgTILCA2pKBH0Ge-WPJpozFsA/viewform?usp=pp_url&entry.1709630956=PLACE";
const PLACE = "PLACE";

const getForm = () => import.meta.env.VITE_FEEDBACK_FORM || FORM;

export const isFeedbackOn = () => getForm() !== "";

// step: the key of the last step that was open, if there is one. Everything here is
// shown in the form before it is sent.
export const getFeedbackLink = (step) => {
  const place = [
    step ?? "-",
    getLanguage(),
    `${window.innerWidth}x${window.innerHeight}`,
    packageJson.version,
  ].join(" | ");
  const link = getForm().replace(PLACE, encodeURIComponent(place));
  // The buttons of the form in the same language.
  return `${link}&hl=${getLanguage()}`;
};
