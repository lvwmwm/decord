// Module ID: 15623
// Function ID: 15624
// Name: useConjurePresenceActivityImage
// Dependencies: [5193, 5995, 15624, 2]
// Exports: default

// Module 15623 (useConjurePresenceActivityImage)
import shared from "shared" /* 5193 */;
import useThemeDefault from "useTheme" /* 5995 */;
import conjurePresenceActivityImageDefault from "conjurePresenceActivityImage" /* 15624 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/presence/useConjurePresenceActivityImage.tsx");

export default function useConjurePresenceActivityImage() {
  const obj = shared;
  const isThemeDarkResult = obj.isThemeDark(useThemeDefault());
  const tmp2 = conjurePresenceActivityImageDefault;
  return isThemeDarkResult ? tmp2.dark : tmp2.light;
};
