// Module ID: 14963
// Function ID: 14964
// Name: useConjurePresenceActivityImage
// Dependencies: [5108, 5310, 14964, 2]
// Exports: default

// Module 14963 (useConjurePresenceActivityImage)
import shared from "shared" /* 5108 */;
import useThemeDefault from "useTheme" /* 5310 */;
import conjurePresenceActivityImageDefault from "conjurePresenceActivityImage" /* 14964 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/presence/useConjurePresenceActivityImage.tsx");

export default function useConjurePresenceActivityImage() {
  const obj = shared;
  const isThemeDarkResult = obj.isThemeDark(useThemeDefault());
  const tmp2 = conjurePresenceActivityImageDefault;
  return isThemeDarkResult ? tmp2.dark : tmp2.light;
};
