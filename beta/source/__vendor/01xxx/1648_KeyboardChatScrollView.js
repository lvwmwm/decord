// Module ID: 1648
// Function ID: 1649
// Name: KeyboardChatScrollView
// Dependencies: [1649, 1657, 1979, 1980, 1981, 1978, 1984, 1990, 1991, 2020]

// Module 1648 (KeyboardChatScrollView)
import KeyboardControllerNative from "KeyboardControllerNative" /* 1649 */;
import animated from "animated" /* 1657 */;
import KeyboardController from "KeyboardController" /* 1978 */;
import _mod1979 from "module_1979" /* 1979 */;
import _mod1980 from "module_1980" /* 1980 */;
import AndroidSoftInputModes from "AndroidSoftInputModes" /* 1981 */;
import _mod1984 from "module_1984" /* 1984 */;
import compat from "compat" /* 1990 */;
import KeyboardAvoidingView from "KeyboardAvoidingView" /* 1991 */;
import OverKeyboardView from "OverKeyboardView" /* 2020 */;

for (const key10013 in KeyboardControllerNative) {
  exports[key10013] = KeyboardControllerNative[key10013];
  continue;
}
for (const key10017 in animated) {
  exports[key10017] = animated[key10017];
  continue;
}
for (const key10021 in _mod1979) {
  exports[key10021] = _mod1979[key10021];
  continue;
}
for (const key10025 in _mod1980) {
  exports[key10025] = _mod1980[key10025];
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
for (const key10037 in _mod1984) {
  exports[key10037] = _mod1984[key10037];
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
