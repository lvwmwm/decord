// Module ID: 14904
// Function ID: 14905
// Name: useConjurePresenceActivityImage
// Dependencies: [5051, 5253, 14905, 2]
// Exports: default

// Module 14904 (useConjurePresenceActivityImage)
import shared from "shared" /* 5051 */;
import useThemeDefault from "useTheme" /* 5253 */;
import conjurePresenceActivityImageDefault from "conjurePresenceActivityImage" /* 14905 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/presence/useConjurePresenceActivityImage.tsx");

export default function useConjurePresenceActivityImage() {
  const obj = shared;
  const isThemeDarkResult = obj.isThemeDark(useThemeDefault());
  const tmp2 = conjurePresenceActivityImageDefault;
  return isThemeDarkResult ? tmp2.dark : tmp2.light;
};
