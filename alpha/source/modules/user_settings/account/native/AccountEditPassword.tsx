// Module ID: 16810
// Function ID: 16811
// Name: AccountEditPassword
// Dependencies: [19, 17, 21, 5244, 575, 16811, 2]

// Module 16810 (AccountEditPassword)
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import UserSettingsAccountEditPasswordDefault from "UserSettingsAccountEditPassword" /* 16811 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import createStyles_mod from "createStyles" /* 5244 */;
import size from "module_2" /* 2 */;

let StyleSheet;
let c2;
let obj2;
({ View: c2, StyleSheet } = react_native);
const jsx = Fragment.jsx;
let createStyles = createStyles_mod;
createStyles = createStyles.createStyles;
const obj = { container: obj2 };
obj2 = { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW };
const merged = Object.assign(StyleSheet.absoluteFillObject);
let closure_4 = createStyles(obj);
const memoResult = react.memo(function AccountEditPassword() {
  return <React2 style={closure_4().container}>{jsx(UserSettingsAccountEditPasswordDefault, {})}</React2>;
});
const result = size.fileFinishedImporting("modules/user_settings/account/native/AccountEditPassword.tsx");

export default memoResult;
