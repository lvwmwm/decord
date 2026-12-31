// Module ID: 16412
// Function ID: 16413
// Name: useConjurePresenceActivityImage
// Dependencies: [5405, 6215, 16413, 2]
// Exports: default

// Module 16412 (useConjurePresenceActivityImage)
import shared from "shared" /* 5405 */;
import useThemeDefault from "useTheme" /* 6215 */;
import conjurePresenceActivityImageDefault from "conjurePresenceActivityImage" /* 16413 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/presence/useConjurePresenceActivityImage.tsx");

export default function useConjurePresenceActivityImage() {
  const obj = shared;
  const isThemeDarkResult = obj.isThemeDark(useThemeDefault());
  const tmp2 = conjurePresenceActivityImageDefault;
  return isThemeDarkResult ? tmp2.dark : tmp2.light;
};
