// Module ID: 15721
// Function ID: 15722
// Name: useConjurePresenceActivityImage
// Dependencies: [5211, 6013, 15722, 2]
// Exports: default

// Module 15721 (useConjurePresenceActivityImage)
import shared from "shared" /* 5211 */;
import useThemeDefault from "useTheme" /* 6013 */;
import conjurePresenceActivityImageDefault from "conjurePresenceActivityImage" /* 15722 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/presence/useConjurePresenceActivityImage.tsx");

export default function useConjurePresenceActivityImage() {
  const obj = shared;
  const isThemeDarkResult = obj.isThemeDark(useThemeDefault());
  const tmp2 = conjurePresenceActivityImageDefault;
  return isThemeDarkResult ? tmp2.dark : tmp2.light;
};
