// Module ID: 15482
// Function ID: 15483
// Name: useConjurePresenceActivityImage
// Dependencies: [5161, 5958, 15483, 2]
// Exports: default

// Module 15482 (useConjurePresenceActivityImage)
import shared from "shared" /* 5161 */;
import useThemeDefault from "useTheme" /* 5958 */;
import conjurePresenceActivityImageDefault from "conjurePresenceActivityImage" /* 15483 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/presence/useConjurePresenceActivityImage.tsx");

export default function useConjurePresenceActivityImage() {
  const obj = shared;
  const isThemeDarkResult = obj.isThemeDark(useThemeDefault());
  const tmp2 = conjurePresenceActivityImageDefault;
  return isThemeDarkResult ? tmp2.dark : tmp2.light;
};
