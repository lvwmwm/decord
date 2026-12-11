// Module ID: 15763
// Function ID: 15764
// Name: useConjurePresenceActivityImage
// Dependencies: [5245, 6047, 15764, 2]
// Exports: default

// Module 15763 (useConjurePresenceActivityImage)
import shared from "shared" /* 5245 */;
import useThemeDefault from "useTheme" /* 6047 */;
import conjurePresenceActivityImageDefault from "conjurePresenceActivityImage" /* 15764 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/presence/useConjurePresenceActivityImage.tsx");

export default function useConjurePresenceActivityImage() {
  const obj = shared;
  const isThemeDarkResult = obj.isThemeDark(useThemeDefault());
  const tmp2 = conjurePresenceActivityImageDefault;
  return isThemeDarkResult ? tmp2.dark : tmp2.light;
};
