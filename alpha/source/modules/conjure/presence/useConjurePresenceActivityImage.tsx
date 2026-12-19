// Module ID: 16123
// Function ID: 16124
// Name: useConjurePresenceActivityImage
// Dependencies: [5306, 6116, 16124, 2]
// Exports: default

// Module 16123 (useConjurePresenceActivityImage)
import shared from "shared" /* 5306 */;
import useThemeDefault from "useTheme" /* 6116 */;
import conjurePresenceActivityImageDefault from "conjurePresenceActivityImage" /* 16124 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/presence/useConjurePresenceActivityImage.tsx");

export default function useConjurePresenceActivityImage() {
  const obj = shared;
  const isThemeDarkResult = obj.isThemeDark(useThemeDefault());
  const tmp2 = conjurePresenceActivityImageDefault;
  return isThemeDarkResult ? tmp2.dark : tmp2.light;
};
