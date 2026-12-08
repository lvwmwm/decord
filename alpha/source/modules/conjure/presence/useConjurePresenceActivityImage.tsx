// Module ID: 15692
// Function ID: 15693
// Name: useConjurePresenceActivityImage
// Dependencies: [5196, 5999, 15693, 2]
// Exports: default

// Module 15692 (useConjurePresenceActivityImage)
import shared from "shared" /* 5196 */;
import useThemeDefault from "useTheme" /* 5999 */;
import conjurePresenceActivityImageDefault from "conjurePresenceActivityImage" /* 15693 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/presence/useConjurePresenceActivityImage.tsx");

export default function useConjurePresenceActivityImage() {
  const obj = shared;
  const isThemeDarkResult = obj.isThemeDark(useThemeDefault());
  const tmp2 = conjurePresenceActivityImageDefault;
  return isThemeDarkResult ? tmp2.dark : tmp2.light;
};
