// Module ID: 15901
// Function ID: 15902
// Name: useConjurePresenceActivityImage
// Dependencies: [5317, 6120, 15902, 2]
// Exports: default

// Module 15901 (useConjurePresenceActivityImage)
import shared from "shared" /* 5317 */;
import useThemeDefault from "useTheme" /* 6120 */;
import conjurePresenceActivityImageDefault from "conjurePresenceActivityImage" /* 15902 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/presence/useConjurePresenceActivityImage.tsx");

export default function useConjurePresenceActivityImage() {
  const obj = shared;
  const isThemeDarkResult = obj.isThemeDark(useThemeDefault());
  const tmp2 = conjurePresenceActivityImageDefault;
  return isThemeDarkResult ? tmp2.dark : tmp2.light;
};
