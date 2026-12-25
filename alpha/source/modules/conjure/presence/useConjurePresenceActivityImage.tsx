// Module ID: 16268
// Function ID: 16269
// Name: useConjurePresenceActivityImage
// Dependencies: [5405, 6214, 16269, 2]
// Exports: default

// Module 16268 (useConjurePresenceActivityImage)
import shared from "shared" /* 5405 */;
import useThemeDefault from "useTheme" /* 6214 */;
import conjurePresenceActivityImageDefault from "conjurePresenceActivityImage" /* 16269 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/presence/useConjurePresenceActivityImage.tsx");

export default function useConjurePresenceActivityImage() {
  const obj = shared;
  const isThemeDarkResult = obj.isThemeDark(useThemeDefault());
  const tmp2 = conjurePresenceActivityImageDefault;
  return isThemeDarkResult ? tmp2.dark : tmp2.light;
};
