// A browser may delete what a site has saved when the device runs out of room. It can be
// asked not to do that with ours. Some decide by themselves, without a word, such as for
// a site that is installed or often used, so the app asks again at each start.
import { hasProgress, subscribeToAll } from "./backup.js";

// Firefox puts the question to the user, who would not know what it is about.
const showsQuestion = () => /firefox\//i.test(navigator.userAgent);

const isProtected = async () =>
  (await navigator.storage?.persisted?.()) === true;

// Gives true if the progress is safe from that now.
export const protectProgress = async () => {
  try {
    if (await isProtected()) return true;
    return (await navigator.storage?.persist?.()) === true;
  } catch {
    // Such as in a private window. The app works all the same.
    return false;
  }
};

// As soon as there is something to lose. Gives a function that stops waiting for that.
export const protectFirstProgress = () => {
  if (showsQuestion()) return () => {};
  if (hasProgress()) {
    protectProgress();
    return () => {};
  }
  const stop = subscribeToAll(() => {
    if (!hasProgress()) return;
    stop();
    protectProgress();
  });
  return stop;
};
