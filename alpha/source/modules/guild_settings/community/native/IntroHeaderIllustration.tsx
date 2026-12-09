// Module ID: 20683
// Function ID: 20684
// Name: IntroHeaderIllustration
// Dependencies: [19, 1071, 21, 6917, 20684, 20685, 20686, 20687, 20688, 20689, 5264, 5921, 9192, 2]
// Exports: IntroHeaderIllustration

// Module 20683 (IntroHeaderIllustration)
import Fragment from "Fragment" /* 21 */;
import Constants from "Constants" /* 1071 */;
import native from "native" /* 5264 */;
import FastImageDefault from "FastImage" /* 5921 */;
import react_native from "react-native" /* 6917 */;
import _mod9192 from "module_9192" /* 9192 */;
import react from "react" /* 19 */;
import "module_20684";
import "module_20685";
import "module_20686";
import "module_20687";
import "module_20688";
import metadata from "module_20689" /* 20689 */;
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
const result = size.fileFinishedImporting("modules/guild_settings/community/native/IntroHeaderIllustration.tsx");

export function IntroHeaderIllustration(arg0) {
  let num;
  let tmpResult;
  obj = native;
  const theme = obj.useThemeContext().theme;
  const obj2 = { source: tmpResult.getIllustrationSource(theme, obj), width: 375, height: num };
  const tmp3 = theme === ThemeTypes.DARK || theme === ThemeTypes.ONYX;
  const tmp5 = FastImageDefault;
  const merged = Object.assign(arg0);
  num = 212;
  const tmp4 = jsx;
  tmpResult = _mod9192;
  if (tmp3) {
    num = 180;
  }
  return tmp4(tmp5, obj2);
}
