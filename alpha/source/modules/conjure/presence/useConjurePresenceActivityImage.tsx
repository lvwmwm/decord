// Module ID: 16065
// Function ID: 16066
// Name: useConjurePresenceActivityImage
// Dependencies: [5334, 6144, 16066, 2]
// Exports: default

// Module 16065 (useConjurePresenceActivityImage)
import shared from "shared" /* 5334 */;
import useThemeDefault from "useTheme" /* 6144 */;
import conjurePresenceActivityImageDefault from "conjurePresenceActivityImage" /* 16066 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/presence/useConjurePresenceActivityImage.tsx");

export default function useConjurePresenceActivityImage() {
  const obj = shared;
  const isThemeDarkResult = obj.isThemeDark(useThemeDefault());
  const tmp2 = conjurePresenceActivityImageDefault;
  return isThemeDarkResult ? tmp2.dark : tmp2.light;
};
