// For a part of a picture that works like a button, also with the keys.
export const asButton = (onPress) => ({
  role: "button",
  tabIndex: 0,
  onClick: onPress,
  onKeyDown: (event) => {
    if (![" ", "Enter"].includes(event.key)) return;
    event.preventDefault();
    onPress();
  },
});
