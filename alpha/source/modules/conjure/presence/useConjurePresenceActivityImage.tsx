// Module ID: 15780
// Function ID: 15781
// Name: useConjurePresenceActivityImage
// Dependencies: [5249, 6050, 15781, 2]
// Exports: default

// Module 15780 (useConjurePresenceActivityImage)
import shared from "shared" /* 5249 */;
import useThemeDefault from "useTheme" /* 6050 */;
import conjurePresenceActivityImageDefault from "conjurePresenceActivityImage" /* 15781 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/presence/useConjurePresenceActivityImage.tsx");

export default function useConjurePresenceActivityImage() {
  const obj = shared;
  const isThemeDarkResult = obj.isThemeDark(useThemeDefault());
  const tmp2 = conjurePresenceActivityImageDefault;
  return isThemeDarkResult ? tmp2.dark : tmp2.light;
};
