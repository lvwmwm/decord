// Module ID: 12729
// Function ID: 12730
// Name: useCanPlayAnimatedEmoji
// Dependencies: [19, 5168, 4979, 2]
// Exports: default

// Module 12729 (useCanPlayAnimatedEmoji)
import UserSettings from "UserSettings" /* 4979 */;
import react2 from "react" /* 5168 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/custom_typing_indicator/native/useCanPlayAnimatedEmoji.tsx");

export default function useCanPlayAnimatedEmoji() {
  const enabled = react.useContext(react2.AccessibilityPreferencesContext).reducedMotion.enabled;
  const AnimateEmoji = UserSettings.AnimateEmoji;
  const tmp = AnimateEmoji.useSetting() && !enabled;
  return tmp;
};
