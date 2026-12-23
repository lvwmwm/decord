// Module ID: 1651
// Function ID: 1652
// Name: KeyboardChatScrollView
// Dependencies: [1652, 1660, 1982, 1983, 1984, 1981, 1987, 1993, 1994, 2023]

// Module 1651 (KeyboardChatScrollView)
import KeyboardControllerNative from "KeyboardControllerNative" /* 1652 */;
import animated from "animated" /* 1660 */;
import KeyboardController from "KeyboardController" /* 1981 */;
import _mod1982 from "module_1982" /* 1982 */;
import _mod1983 from "module_1983" /* 1983 */;
import AndroidSoftInputModes from "AndroidSoftInputModes" /* 1984 */;
import _mod1987 from "module_1987" /* 1987 */;
import compat from "compat" /* 1993 */;
import KeyboardAvoidingView from "KeyboardAvoidingView" /* 1994 */;
import OverKeyboardView from "OverKeyboardView" /* 2023 */;

for (const key10013 in KeyboardControllerNative) {
  exports[key10013] = KeyboardControllerNative[key10013];
  continue;
}
for (const key10017 in animated) {
  exports[key10017] = animated[key10017];
  continue;
}
for (const key10021 in _mod1982) {
  exports[key10021] = _mod1982[key10021];
  continue;
}
for (const key10025 in _mod1983) {
  exports[key10025] = _mod1983[key10025];
  continue;
}
for (const key10029 in AndroidSoftInputModes) {
  exports[key10029] = AndroidSoftInputModes[key10029];
  continue;
}
for (const key10033 in KeyboardController) {
  exports[key10033] = KeyboardController[key10033];
  continue;
}
for (const key10037 in _mod1987) {
  exports[key10037] = _mod1987[key10037];
  continue;
}
for (const key10041 in compat) {
  exports[key10041] = compat[key10041];
  continue;
}
const KeyboardAvoidingView_export = KeyboardAvoidingView.KeyboardAvoidingView;
const OverKeyboardView_export = OverKeyboardView.OverKeyboardView;

export const KeyboardChatScrollView = KeyboardAvoidingView.KeyboardChatScrollView;
export { KeyboardAvoidingView_export as KeyboardAvoidingView };
export const KeyboardStickyView = KeyboardAvoidingView.KeyboardStickyView;
export const KeyboardAwareScrollView = KeyboardAvoidingView.KeyboardAwareScrollView;
export const KeyboardToolbar = KeyboardAvoidingView.KeyboardToolbar;
export const DefaultKeyboardToolbarTheme = KeyboardAvoidingView.DefaultKeyboardToolbarTheme;
export { OverKeyboardView_export as OverKeyboardView };
export const KeyboardExtender = OverKeyboardView.KeyboardExtender;
