// Module ID: 1649
// Function ID: 1650
// Name: KeyboardChatScrollView
// Dependencies: [1650, 1658, 1980, 1981, 1982, 1979, 1985, 1991, 1992, 2021]

// Module 1649 (KeyboardChatScrollView)
import KeyboardControllerNative from "KeyboardControllerNative" /* 1650 */;
import animated from "animated" /* 1658 */;
import KeyboardController from "KeyboardController" /* 1979 */;
import _mod1980 from "module_1980" /* 1980 */;
import _mod1981 from "module_1981" /* 1981 */;
import AndroidSoftInputModes from "AndroidSoftInputModes" /* 1982 */;
import _mod1985 from "module_1985" /* 1985 */;
import compat from "compat" /* 1991 */;
import KeyboardAvoidingView from "KeyboardAvoidingView" /* 1992 */;
import OverKeyboardView from "OverKeyboardView" /* 2021 */;

for (const key10013 in KeyboardControllerNative) {
  exports[key10013] = KeyboardControllerNative[key10013];
  continue;
}
for (const key10017 in animated) {
  exports[key10017] = animated[key10017];
  continue;
}
for (const key10021 in _mod1980) {
  exports[key10021] = _mod1980[key10021];
  continue;
}
for (const key10025 in _mod1981) {
  exports[key10025] = _mod1981[key10025];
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
for (const key10037 in _mod1985) {
  exports[key10037] = _mod1985[key10037];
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
