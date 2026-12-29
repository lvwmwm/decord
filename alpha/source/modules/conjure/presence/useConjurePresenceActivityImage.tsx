// Module ID: 16326
// Function ID: 16327
// Name: useConjurePresenceActivityImage
// Dependencies: [5405, 6215, 16327, 2]
// Exports: default

// Module 16326 (useConjurePresenceActivityImage)
import shared from "shared" /* 5405 */;
import useThemeDefault from "useTheme" /* 6215 */;
import conjurePresenceActivityImageDefault from "conjurePresenceActivityImage" /* 16327 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/presence/useConjurePresenceActivityImage.tsx");

export default function useConjurePresenceActivityImage() {
  const obj = shared;
  const isThemeDarkResult = obj.isThemeDark(useThemeDefault());
  const tmp2 = conjurePresenceActivityImageDefault;
  return isThemeDarkResult ? tmp2.dark : tmp2.light;
};
