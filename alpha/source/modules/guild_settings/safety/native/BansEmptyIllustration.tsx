// Module ID: 20979
// Function ID: 20980
// Name: BansEmptyIllustration
// Dependencies: [19, 1071, 21, 7027, 20980, 20981, 20982, 20983, 20984, 20985, 5370, 6027, 9323, 2]
// Exports: BansEmptyIllustration

// Module 20979 (BansEmptyIllustration)
import Fragment from "Fragment" /* 21 */;
import Constants from "Constants" /* 1071 */;
import native from "native" /* 5370 */;
import FastImageDefault from "FastImage" /* 6027 */;
import react_native from "react-native" /* 7027 */;
import _mod9323 from "module_9323" /* 9323 */;
import react from "react" /* 19 */;
import "module_20980";
import "module_20981";
import "module_20982";
import "module_20983";
import "module_20984";
import metadata from "module_20985" /* 20985 */;
import size from "module_2" /* 2 */;

const dark = () => {
  const obj2 = { 1: null, 2: null, 3: { uri: metadata } };
  const obj3 = { uri: metadata };
  obj2[1] = obj3;
  const obj4 = { uri: metadata };
  obj2[3] = obj4;
  obj = react_native;
  return obj.getAssetSource(obj2);
};
const ThemeTypes = Constants.ThemeTypes;
const jsx = Fragment.jsx;
let obj = { dark, darker: dark, light: dark };
const result = size.fileFinishedImporting("modules/guild_settings/safety/native/BansEmptyIllustration.tsx");

export function BansEmptyIllustration(arg0) {
  let num;
  let num2;
  let tmpResult;
  obj = native;
  const theme = obj.useThemeContext().theme;
  const obj2 = { source: tmpResult.getIllustrationSource(theme, obj), width: num, height: num2 };
  const tmp5 = FastImageDefault;
  const merged = Object.assign(arg0);
  num = 250;
  const tmp4 = jsx;
  tmpResult = _mod9323;
  if (theme === ThemeTypes.DARK || theme === ThemeTypes.ONYX) {
    num = 256;
  }
  num2 = 200;
  if (theme === ThemeTypes.DARK || theme === ThemeTypes.ONYX) {
    num2 = 212;
  }
  return tmp4(tmp5, obj2);
}
