// Module ID: 1650
// Function ID: 1651
// Name: KeyboardChatScrollView
// Dependencies: [1651, 1659, 1981, 1982, 1983, 1980, 1986, 1992, 1993, 2022]

// Module 1650 (KeyboardChatScrollView)
import KeyboardControllerNative from "KeyboardControllerNative" /* 1651 */;
import animated from "animated" /* 1659 */;
import KeyboardController from "KeyboardController" /* 1980 */;
import _mod1981 from "module_1981" /* 1981 */;
import _mod1982 from "module_1982" /* 1982 */;
import AndroidSoftInputModes from "AndroidSoftInputModes" /* 1983 */;
import _mod1986 from "module_1986" /* 1986 */;
import compat from "compat" /* 1992 */;
import KeyboardAvoidingView from "KeyboardAvoidingView" /* 1993 */;
import OverKeyboardView from "OverKeyboardView" /* 2022 */;

for (const key10013 in KeyboardControllerNative) {
  exports[key10013] = KeyboardControllerNative[key10013];
  continue;
}
for (const key10017 in animated) {
  exports[key10017] = animated[key10017];
  continue;
}
for (const key10021 in _mod1981) {
  exports[key10021] = _mod1981[key10021];
  continue;
}
for (const key10025 in _mod1982) {
  exports[key10025] = _mod1982[key10025];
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
for (const key10037 in _mod1986) {
  exports[key10037] = _mod1986[key10037];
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
