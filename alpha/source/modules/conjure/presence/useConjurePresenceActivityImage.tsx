// Module ID: 15941
// Function ID: 15942
// Name: useConjurePresenceActivityImage
// Dependencies: [5322, 6135, 15942, 2]
// Exports: default

// Module 15941 (useConjurePresenceActivityImage)
import shared from "shared" /* 5322 */;
import useThemeDefault from "useTheme" /* 6135 */;
import conjurePresenceActivityImageDefault from "conjurePresenceActivityImage" /* 15942 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/presence/useConjurePresenceActivityImage.tsx");

export default function useConjurePresenceActivityImage() {
  const obj = shared;
  const isThemeDarkResult = obj.isThemeDark(useThemeDefault());
  const tmp2 = conjurePresenceActivityImageDefault;
  return isThemeDarkResult ? tmp2.dark : tmp2.light;
};
