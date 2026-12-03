// Module ID: 1646
// Function ID: 1647
// Name: KeyboardChatScrollView
// Dependencies: [1647, 1655, 1977, 1978, 1979, 1976, 1982, 1988, 1989, 2018]

// Module 1646 (KeyboardChatScrollView)
import KeyboardControllerNative from "KeyboardControllerNative" /* 1647 */;
import animated from "animated" /* 1655 */;
import KeyboardController from "KeyboardController" /* 1976 */;
import _mod1977 from "module_1977" /* 1977 */;
import _mod1978 from "module_1978" /* 1978 */;
import AndroidSoftInputModes from "AndroidSoftInputModes" /* 1979 */;
import _mod1982 from "module_1982" /* 1982 */;
import compat from "compat" /* 1988 */;
import KeyboardAvoidingView from "KeyboardAvoidingView" /* 1989 */;
import OverKeyboardView from "OverKeyboardView" /* 2018 */;

for (const key10013 in KeyboardControllerNative) {
  exports[key10013] = KeyboardControllerNative[key10013];
  continue;
}
for (const key10017 in animated) {
  exports[key10017] = animated[key10017];
  continue;
}
for (const key10021 in _mod1977) {
  exports[key10021] = _mod1977[key10021];
  continue;
}
for (const key10025 in _mod1978) {
  exports[key10025] = _mod1978[key10025];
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
for (const key10037 in _mod1982) {
  exports[key10037] = _mod1982[key10037];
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
