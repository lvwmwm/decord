// Module ID: 15680
// Function ID: 15681
// Name: useConjurePresenceActivityImage
// Dependencies: [5195, 5998, 15681, 2]
// Exports: default

// Module 15680 (useConjurePresenceActivityImage)
import shared from "shared" /* 5195 */;
import useThemeDefault from "useTheme" /* 5998 */;
import conjurePresenceActivityImageDefault from "conjurePresenceActivityImage" /* 15681 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/presence/useConjurePresenceActivityImage.tsx");

export default function useConjurePresenceActivityImage() {
  const obj = shared;
  const isThemeDarkResult = obj.isThemeDark(useThemeDefault());
  const tmp2 = conjurePresenceActivityImageDefault;
  return isThemeDarkResult ? tmp2.dark : tmp2.light;
};
