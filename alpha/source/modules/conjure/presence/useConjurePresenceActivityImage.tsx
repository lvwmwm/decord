// Module ID: 16267
// Function ID: 16268
// Name: useConjurePresenceActivityImage
// Dependencies: [5405, 6214, 16268, 2]
// Exports: default

// Module 16267 (useConjurePresenceActivityImage)
import shared from "shared" /* 5405 */;
import useThemeDefault from "useTheme" /* 6214 */;
import conjurePresenceActivityImageDefault from "conjurePresenceActivityImage" /* 16268 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/presence/useConjurePresenceActivityImage.tsx");

export default function useConjurePresenceActivityImage() {
  const obj = shared;
  const isThemeDarkResult = obj.isThemeDark(useThemeDefault());
  const tmp2 = conjurePresenceActivityImageDefault;
  return isThemeDarkResult ? tmp2.dark : tmp2.light;
};
