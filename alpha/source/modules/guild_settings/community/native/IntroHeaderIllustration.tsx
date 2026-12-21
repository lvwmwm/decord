// Module ID: 21045
// Function ID: 21046
// Name: IntroHeaderIllustration
// Dependencies: [19, 1071, 21, 7024, 21046, 21047, 21048, 21049, 21050, 21051, 5332, 6023, 9321, 2]
// Exports: IntroHeaderIllustration

// Module 21045 (IntroHeaderIllustration)
import Fragment from "Fragment" /* 21 */;
import Constants from "Constants" /* 1071 */;
import native from "native" /* 5332 */;
import FastImageDefault from "FastImage" /* 6023 */;
import react_native from "react-native" /* 7024 */;
import _mod9321 from "module_9321" /* 9321 */;
import react from "react" /* 19 */;
import "module_21046";
import "module_21047";
import "module_21048";
import "module_21049";
import "module_21050";
import metadata from "module_21051" /* 21051 */;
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
  tmpResult = _mod9321;
  if (tmp3) {
    num = 180;
  }
  return tmp4(tmp5, obj2);
}
