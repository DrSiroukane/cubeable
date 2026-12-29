// What the learner has to do now, or what was wrong.
export const getMessage = ({
  words,
  letterSet: {
    START_LETTER,
    isNewLoop,
    isOfStart,
    readLetters,
    hasOnlyColours,
  },
  cube,
  task,
  stage,
  letters,
  result,
  isGuided,
  isWrong,
  hadHelp,
}) => {
  const { numRight, nextLetters, state } = result;
  if (stage === "look") {
    return { blind: words.look, remember: words.lookAtLetters }[task];
  }
  if (stage === "write" && task !== "write") {
    return task === "blind" ? words.fromMemory : words.remembered;
  }
  if (result.isDone) {
    if (task === "remember") return words.allRemembered;
    if (task === "blind") return words.solved;
    return hadHelp ? words.withHelp : words.allRight;
  }
  if (task === "remember") {
    return numRight < letters.length
      ? words.wrongMemory(numRight + 1)
      : words.missingMemory;
  }
  if (task === "blind") {
    if (numRight === letters.length) return words.missing;
    if (nextLetters.length === 0) return words.tooMany(numRight + 1);
    return isNewLoop(state)
      ? words.wrongLoop(numRight + 1)
      : words.wrongLetter(numRight + 1, letters[numRight], nextLetters[0]);
  }
  const place = letters.at(-1) ?? START_LETTER;
  if (isNewLoop(state)) {
    if (isWrong) return words.alreadyRight;
    // Why there is no letter to write for the sticker that the learner is looking at. At the
    // end of a later loop, that is the one where it began.
    const letter = !hasOnlyColours && readLetters(cube)[place];
    return letter && letter !== place && isOfStart(letter)
      ? words.endOfLoop(place, letter)
      : words.newLoop;
  }
  if (isWrong) return isGuided ? words.readAgain : words.notThere(place);
  return letters.length > 0 ? words.next(place) : words.first(place);
};
