// Module ID: 15553
// Function ID: 15554
// Name: useConjurePresenceActivityImage
// Dependencies: [5225, 6022, 15554, 2]
// Exports: default

// Module 15553 (useConjurePresenceActivityImage)
import shared from "shared" /* 5225 */;
import useThemeDefault from "useTheme" /* 6022 */;
import conjurePresenceActivityImageDefault from "conjurePresenceActivityImage" /* 15554 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/presence/useConjurePresenceActivityImage.tsx");

export default function useConjurePresenceActivityImage() {
  const obj = shared;
  const isThemeDarkResult = obj.isThemeDark(useThemeDefault());
  const tmp2 = conjurePresenceActivityImageDefault;
  return isThemeDarkResult ? tmp2.dark : tmp2.light;
};
