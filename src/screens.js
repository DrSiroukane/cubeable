// The screens that come after the home screen. See laterScreen.jsx.
import { makeLaterScreen } from "./ui/laterScreen";

export const CubeScreen = makeLaterScreen(() => import("./CubeScreen"));
export const TimerScreen = makeLaterScreen(
  () => import("./features/timer/TimerScreen")
);
export const TimesScreen = makeLaterScreen(
  () => import("./features/timer/TimesScreen")
);
export const SheetScreen = makeLaterScreen(
  () => import("./features/sheet/SheetScreen")
);
export const OwnCubeScreen = makeLaterScreen(
  () => import("./features/own/OwnCubeScreen")
);

export const SessionScreen = makeLaterScreen(
  () => import("./features/coach/SessionScreen")
);

// The cube first, as the lessons need it.
export const preloadScreens = async () => {
  await CubeScreen.preload();
  await Promise.all(
    [TimerScreen, TimesScreen, SheetScreen, OwnCubeScreen, SessionScreen].map(
      ({ preload }) => preload()
    )
  );
};
