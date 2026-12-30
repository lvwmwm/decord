// Module ID: 16389
// Function ID: 16390
// Name: useConjurePresenceActivityImage
// Dependencies: [5405, 6215, 16390, 2]
// Exports: default

// Module 16389 (useConjurePresenceActivityImage)
import shared from "shared" /* 5405 */;
import useThemeDefault from "useTheme" /* 6215 */;
import conjurePresenceActivityImageDefault from "conjurePresenceActivityImage" /* 16390 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/presence/useConjurePresenceActivityImage.tsx");

export default function useConjurePresenceActivityImage() {
  const obj = shared;
  const isThemeDarkResult = obj.isThemeDark(useThemeDefault());
  const tmp2 = conjurePresenceActivityImageDefault;
  return isThemeDarkResult ? tmp2.dark : tmp2.light;
};
