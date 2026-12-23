// Module ID: 21169
// Function ID: 21170
// Name: IntroHeaderIllustration
// Dependencies: [19, 1071, 21, 7122, 21170, 21171, 21172, 21173, 21174, 21175, 5431, 6121, 9437, 2]
// Exports: IntroHeaderIllustration

// Module 21169 (IntroHeaderIllustration)
import Fragment from "Fragment" /* 21 */;
import Constants from "Constants" /* 1071 */;
import native from "native" /* 5431 */;
import FastImageDefault from "FastImage" /* 6121 */;
import react_native from "react-native" /* 7122 */;
import _mod9437 from "module_9437" /* 9437 */;
import react from "react" /* 19 */;
import "module_21170";
import "module_21171";
import "module_21172";
import "module_21173";
import "module_21174";
import metadata from "module_21175" /* 21175 */;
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
  tmpResult = _mod9437;
  if (tmp3) {
    num = 180;
  }
  return tmp4(tmp5, obj2);
}
