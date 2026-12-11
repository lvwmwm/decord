// Module ID: 12970
// Function ID: 12971
// Name: useCanPlayAnimatedEmoji
// Dependencies: [19, 5252, 5062, 2]
// Exports: default

// Module 12970 (useCanPlayAnimatedEmoji)
import UserSettings from "UserSettings" /* 5062 */;
import react2 from "react" /* 5252 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/custom_typing_indicator/native/useCanPlayAnimatedEmoji.tsx");

export default function useCanPlayAnimatedEmoji() {
  const enabled = react.useContext(react2.AccessibilityPreferencesContext).reducedMotion.enabled;
  const AnimateEmoji = UserSettings.AnimateEmoji;
  const tmp = AnimateEmoji.useSetting() && !enabled;
  return tmp;
};
