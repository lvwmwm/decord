// Module ID: 15903
// Function ID: 15904
// Name: useConjurePresenceActivityImage
// Dependencies: [5317, 6120, 15904, 2]
// Exports: default

// Module 15903 (useConjurePresenceActivityImage)
import shared from "shared" /* 5317 */;
import useThemeDefault from "useTheme" /* 6120 */;
import conjurePresenceActivityImageDefault from "conjurePresenceActivityImage" /* 15904 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/presence/useConjurePresenceActivityImage.tsx");

export default function useConjurePresenceActivityImage() {
  const obj = shared;
  const isThemeDarkResult = obj.isThemeDark(useThemeDefault());
  const tmp2 = conjurePresenceActivityImageDefault;
  return isThemeDarkResult ? tmp2.dark : tmp2.light;
};
