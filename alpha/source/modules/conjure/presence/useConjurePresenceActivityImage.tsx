// Module ID: 16131
// Function ID: 16132
// Name: useConjurePresenceActivityImage
// Dependencies: [5306, 6116, 16132, 2]
// Exports: default

// Module 16131 (useConjurePresenceActivityImage)
import shared from "shared" /* 5306 */;
import useThemeDefault from "useTheme" /* 6116 */;
import conjurePresenceActivityImageDefault from "conjurePresenceActivityImage" /* 16132 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/presence/useConjurePresenceActivityImage.tsx");

export default function useConjurePresenceActivityImage() {
  const obj = shared;
  const isThemeDarkResult = obj.isThemeDark(useThemeDefault());
  const tmp2 = conjurePresenceActivityImageDefault;
  return isThemeDarkResult ? tmp2.dark : tmp2.light;
};
