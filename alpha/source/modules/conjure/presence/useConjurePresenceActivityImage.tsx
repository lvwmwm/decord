// Module ID: 15679
// Function ID: 15680
// Name: useConjurePresenceActivityImage
// Dependencies: [5193, 5996, 15680, 2]
// Exports: default

// Module 15679 (useConjurePresenceActivityImage)
import shared from "shared" /* 5193 */;
import useThemeDefault from "useTheme" /* 5996 */;
import conjurePresenceActivityImageDefault from "conjurePresenceActivityImage" /* 15680 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/presence/useConjurePresenceActivityImage.tsx");

export default function useConjurePresenceActivityImage() {
  const obj = shared;
  const isThemeDarkResult = obj.isThemeDark(useThemeDefault());
  const tmp2 = conjurePresenceActivityImageDefault;
  return isThemeDarkResult ? tmp2.dark : tmp2.light;
};
