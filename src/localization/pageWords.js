// What search engines, shared links and the first moment of a visit say, and what the
// app says when it cannot even load its other words. The build needs
// this too, so nothing else belongs in here. See scripts/pagesPlugin.js.
export const NAME = "Cubeable";

export const PAGE_WORDS = {
  en: {
    title: "Cubeable: learn to solve the Rubik’s Cube, step by step",
    description:
      "Learn on a 3D cube that you can turn, from your first look at a cube to a fast solve. From 2x2 to 5x5, Pyraminx, Skewb, Square-1 and Megaminx, with help for your own scrambled cube. Free, without ads and without an account.",
    short: "Learn to solve the cube",
    needsJavaScript:
      "This app needs JavaScript. Please switch it on in your browser.",
    failed: {
      noWords:
        "The app could not be loaded. Check your internet connection, and try again.",
      again: "Try again",
      crashed: "Something went wrong. Your progress is still there.",
      start: "Back to the start",
    },
  },
  fr: {
    title: "Cubeable : apprends à résoudre le Rubik’s Cube, étape par étape",
    description:
      "Apprends sur un cube en 3D que tu peux tourner, du tout premier regard sur un cube à une résolution rapide. Du 2x2 au 5x5, Pyraminx, Skewb, Square-1 et Megaminx, avec de l’aide pour ton propre cube mélangé. Gratuit, sans publicité et sans compte.",
    short: "Apprends à résoudre le cube",
    needsJavaScript:
      "Cette application a besoin de JavaScript. Active-le dans ton navigateur.",
    failed: {
      noWords:
        "L’application n’a pas pu être chargée. Vérifie ta connexion à internet, puis réessaie.",
      again: "Réessayer",
      crashed: "Quelque chose n’a pas marché. Ta progression est toujours là.",
      start: "Retour au début",
    },
  },
  ar: {
    title: "Cubeable: تعلّم حلّ مكعب روبيك خطوة بخطوة",
    description:
      "تعلّم على مكعب ثلاثي الأبعاد يمكنك تدويره، من أول نظرة إلى المكعب حتى الحلّ السريع. من 2x2 إلى 5x5، ومع Pyraminx و Skewb و Square-1 و Megaminx، ومساعدة في حلّ مكعبك المخلوط. مجاني، بلا إعلانات وبلا حساب.",
    short: "تعلّم حلّ المكعب",
    needsJavaScript: "يحتاج هذا التطبيق إلى JavaScript. فعّله في متصفّحك.",
    failed: {
      noWords:
        "تعذّر تحميل التطبيق. تحقّق من اتصالك بالإنترنت، ثم حاول مرة أخرى.",
      again: "حاول مرة أخرى",
      crashed: "حدث خطأ ما. تقدّمك ما زال محفوظًا.",
      start: "العودة إلى البداية",
    },
  },
};
