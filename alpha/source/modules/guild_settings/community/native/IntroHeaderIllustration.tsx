// Module ID: 20988
// Function ID: 20989
// Name: IntroHeaderIllustration
// Dependencies: [19, 1071, 21, 7027, 20989, 20990, 20991, 20992, 20993, 20994, 5370, 6027, 9323, 2]
// Exports: IntroHeaderIllustration

// Module 20988 (IntroHeaderIllustration)
import Fragment from "Fragment" /* 21 */;
import Constants from "Constants" /* 1071 */;
import native from "native" /* 5370 */;
import FastImageDefault from "FastImage" /* 6027 */;
import react_native from "react-native" /* 7027 */;
import _mod9323 from "module_9323" /* 9323 */;
import react from "react" /* 19 */;
import "module_20989";
import "module_20990";
import "module_20991";
import "module_20992";
import "module_20993";
import metadata from "module_20994" /* 20994 */;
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
  tmpResult = _mod9323;
  if (tmp3) {
    num = 180;
  }
  return tmp4(tmp5, obj2);
}
