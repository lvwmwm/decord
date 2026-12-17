// Module ID: 13203
// Function ID: 13204
// Name: useCanPlayAnimatedEmoji
// Dependencies: [19, 5329, 5143, 2]
// Exports: default

// Module 13203 (useCanPlayAnimatedEmoji)
import UserSettings from "UserSettings" /* 5143 */;
import react2 from "react" /* 5329 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/custom_typing_indicator/native/useCanPlayAnimatedEmoji.tsx");

export default function useCanPlayAnimatedEmoji() {
  const enabled = react.useContext(react2.AccessibilityPreferencesContext).reducedMotion.enabled;
  const AnimateEmoji = UserSettings.AnimateEmoji;
  const tmp = AnimateEmoji.useSetting() && !enabled;
  return tmp;
};
