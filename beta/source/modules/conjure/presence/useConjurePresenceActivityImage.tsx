// Module ID: 16255
// Function ID: 16256
// Name: useConjurePresenceActivityImage
// Dependencies: [5403, 6212, 16256, 2]
// Exports: default

// Module 16255 (useConjurePresenceActivityImage)
import shared from "shared" /* 5403 */;
import useThemeDefault from "useTheme" /* 6212 */;
import conjurePresenceActivityImageDefault from "conjurePresenceActivityImage" /* 16256 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/presence/useConjurePresenceActivityImage.tsx");

export default function useConjurePresenceActivityImage() {
  const obj = shared;
  const isThemeDarkResult = obj.isThemeDark(useThemeDefault());
  const tmp2 = conjurePresenceActivityImageDefault;
  return isThemeDarkResult ? tmp2.dark : tmp2.light;
};
