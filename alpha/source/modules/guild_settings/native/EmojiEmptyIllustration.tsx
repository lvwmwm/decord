// Module ID: 21001
// Function ID: 21002
// Name: EmojiEmptyIllustration
// Dependencies: [19, 1071, 21, 7122, 21002, 21003, 21004, 21005, 21006, 21007, 5431, 6121, 9441, 2]
// Exports: EmojiEmptyIllustration

// Module 21001 (EmojiEmptyIllustration)
import Fragment from "Fragment" /* 21 */;
import Constants from "Constants" /* 1071 */;
import native from "native" /* 5431 */;
import FastImageDefault from "FastImage" /* 6121 */;
import react_native from "react-native" /* 7122 */;
import _mod9441 from "module_9441" /* 9441 */;
import react from "react" /* 19 */;
import "module_21002";
import "module_21003";
import "module_21004";
import "module_21005";
import "module_21006";
import metadata from "module_21007" /* 21007 */;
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
const result = size.fileFinishedImporting("modules/guild_settings/native/EmojiEmptyIllustration.tsx");

export function EmojiEmptyIllustration(arg0) {
  let num;
  let num2;
  let tmpResult;
  obj = native;
  const theme = obj.useThemeContext().theme;
  const obj2 = { source: tmpResult.getIllustrationSource(theme, obj), width: num, height: num2 };
  const tmp5 = FastImageDefault;
  const merged = Object.assign(arg0);
  num = 181;
  const tmp4 = jsx;
  tmpResult = _mod9441;
  if (theme === ThemeTypes.DARK || theme === ThemeTypes.ONYX) {
    num = 272;
  }
  num2 = 141;
  if (theme === ThemeTypes.DARK || theme === ThemeTypes.ONYX) {
    num2 = 212;
  }
  return tmp4(tmp5, obj2);
}
