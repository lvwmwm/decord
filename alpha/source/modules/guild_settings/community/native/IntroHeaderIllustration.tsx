// Module ID: 20762
// Function ID: 20763
// Name: IntroHeaderIllustration
// Dependencies: [19, 1071, 21, 6956, 20763, 20764, 20765, 20766, 20767, 20768, 5302, 5958, 9239, 2]
// Exports: IntroHeaderIllustration

// Module 20762 (IntroHeaderIllustration)
import Fragment from "Fragment" /* 21 */;
import Constants from "Constants" /* 1071 */;
import native from "native" /* 5302 */;
import FastImageDefault from "FastImage" /* 5958 */;
import react_native from "react-native" /* 6956 */;
import _mod9239 from "module_9239" /* 9239 */;
import react from "react" /* 19 */;
import "module_20763";
import "module_20764";
import "module_20765";
import "module_20766";
import "module_20767";
import metadata from "module_20768" /* 20768 */;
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
  tmpResult = _mod9239;
  if (tmp3) {
    num = 180;
  }
  return tmp4(tmp5, obj2);
}
