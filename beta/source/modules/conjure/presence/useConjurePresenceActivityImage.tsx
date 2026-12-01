// Module ID: 14905
// Function ID: 14906
// Name: useConjurePresenceActivityImage
// Dependencies: [5051, 5253, 14906, 2]
// Exports: default

// Module 14905 (useConjurePresenceActivityImage)
import shared from "shared" /* 5051 */;
import useThemeDefault from "useTheme" /* 5253 */;
import conjurePresenceActivityImageDefault from "conjurePresenceActivityImage" /* 14906 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/presence/useConjurePresenceActivityImage.tsx");

export default function useConjurePresenceActivityImage() {
  const obj = shared;
  const isThemeDarkResult = obj.isThemeDark(useThemeDefault());
  const tmp2 = conjurePresenceActivityImageDefault;
  return isThemeDarkResult ? tmp2.dark : tmp2.light;
};
