// Module ID: 15807
// Function ID: 15808
// Name: useConjurePresenceActivityImage
// Dependencies: [5251, 6050, 15808, 2]
// Exports: default

// Module 15807 (useConjurePresenceActivityImage)
import shared from "shared" /* 5251 */;
import useThemeDefault from "useTheme" /* 6050 */;
import conjurePresenceActivityImageDefault from "conjurePresenceActivityImage" /* 15808 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/presence/useConjurePresenceActivityImage.tsx");

export default function useConjurePresenceActivityImage() {
  const obj = shared;
  const isThemeDarkResult = obj.isThemeDark(useThemeDefault());
  const tmp2 = conjurePresenceActivityImageDefault;
  return isThemeDarkResult ? tmp2.dark : tmp2.light;
};
