// Module ID: 12902
// Function ID: 12903
// Name: useCanPlayAnimatedEmoji
// Dependencies: [19, 5203, 5013, 2]
// Exports: default

// Module 12902 (useCanPlayAnimatedEmoji)
import UserSettings from "UserSettings" /* 5013 */;
import react2 from "react" /* 5203 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/custom_typing_indicator/native/useCanPlayAnimatedEmoji.tsx");

export default function useCanPlayAnimatedEmoji() {
  const enabled = react.useContext(react2.AccessibilityPreferencesContext).reducedMotion.enabled;
  const AnimateEmoji = UserSettings.AnimateEmoji;
  const tmp = AnimateEmoji.useSetting() && !enabled;
  return tmp;
};
