// Module ID: 20731
// Function ID: 20732
// Name: IntroHeaderIllustration
// Dependencies: [19, 1071, 21, 6951, 20732, 20733, 20734, 20735, 20736, 20737, 5298, 5955, 9228, 2]
// Exports: IntroHeaderIllustration

// Module 20731 (IntroHeaderIllustration)
import Fragment from "Fragment" /* 21 */;
import Constants from "Constants" /* 1071 */;
import native from "native" /* 5298 */;
import FastImageDefault from "FastImage" /* 5955 */;
import react_native from "react-native" /* 6951 */;
import _mod9228 from "module_9228" /* 9228 */;
import react from "react" /* 19 */;
import "module_20732";
import "module_20733";
import "module_20734";
import "module_20735";
import "module_20736";
import metadata from "module_20737" /* 20737 */;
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
  tmpResult = _mod9228;
  if (tmp3) {
    num = 180;
  }
  return tmp4(tmp5, obj2);
}
