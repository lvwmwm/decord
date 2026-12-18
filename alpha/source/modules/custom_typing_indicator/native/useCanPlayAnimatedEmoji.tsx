// Module ID: 13233
// Function ID: 13234
// Name: useCanPlayAnimatedEmoji
// Dependencies: [19, 5341, 5155, 2]
// Exports: default

// Module 13233 (useCanPlayAnimatedEmoji)
import UserSettings from "UserSettings" /* 5155 */;
import react2 from "react" /* 5341 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/custom_typing_indicator/native/useCanPlayAnimatedEmoji.tsx");

export default function useCanPlayAnimatedEmoji() {
  const enabled = react.useContext(react2.AccessibilityPreferencesContext).reducedMotion.enabled;
  const AnimateEmoji = UserSettings.AnimateEmoji;
  const tmp = AnimateEmoji.useSetting() && !enabled;
  return tmp;
};
