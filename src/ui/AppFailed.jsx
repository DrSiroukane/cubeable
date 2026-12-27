// When the app itself does not work. The other words may be missing then, so these are
// in the first file, in every language.
import { Component } from "react";
import { PAGE_WORDS } from "../localization/pageWords";
import { leaveTopic } from "../lessons/topics";
import { LANGUAGES, getLanguage } from "../localization/words";
import FailedCard from "./FailedCard";

const useFirstWords = () => {
  const language = getLanguage();
  const dir = LANGUAGES[language].isRightToLeft ? "rtl" : "ltr";
  return {
    ...PAGE_WORDS[language].failed,
    attributes: { lang: language, dir },
  };
};

// The browser may remember that a file did not come, so only loading the page again helps.
export const WordsFailed = () => {
  const { noWords, again, attributes } = useFirstWords();
  return (
    <FailedCard
      text={noWords}
      button={again}
      onGoOn={() => window.location.reload()}
      {...attributes}
    />
  );
};

// The browser would open the same screen again, and with it maybe the same problem.
const startAgain = () => {
  leaveTopic(null);
  window.location.reload();
};

const Crashed = () => {
  const { crashed, start, attributes } = useFirstWords();
  return (
    <FailedCard
      text={crashed}
      button={start}
      onGoOn={startAgain}
      {...attributes}
    />
  );
};

// React would take everything off the page, without a word. Only a class can do this.
export class CrashGuard extends Component {
  state = { hasCrashed: false };

  static getDerivedStateFromError() {
    return { hasCrashed: true };
  }

  render() {
    return this.state.hasCrashed ? <Crashed /> : this.props.children;
  }
}
