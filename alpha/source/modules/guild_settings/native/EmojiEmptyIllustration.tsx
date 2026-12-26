// Module ID: 20996
// Function ID: 20997
// Name: EmojiEmptyIllustration
// Dependencies: [19, 1071, 21, 7122, 20997, 20998, 20999, 21000, 21001, 21002, 5431, 6121, 9440, 2]
// Exports: EmojiEmptyIllustration

// Module 20996 (EmojiEmptyIllustration)
import Fragment from "Fragment" /* 21 */;
import Constants from "Constants" /* 1071 */;
import native from "native" /* 5431 */;
import FastImageDefault from "FastImage" /* 6121 */;
import react_native from "react-native" /* 7122 */;
import _mod9440 from "module_9440" /* 9440 */;
import react from "react" /* 19 */;
import "module_20997";
import "module_20998";
import "module_20999";
import "module_21000";
import "module_21001";
import metadata from "module_21002" /* 21002 */;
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
  tmpResult = _mod9440;
  if (theme === ThemeTypes.DARK || theme === ThemeTypes.ONYX) {
    num = 272;
  }
  num2 = 141;
  if (theme === ThemeTypes.DARK || theme === ThemeTypes.ONYX) {
    num2 = 212;
  }
  return tmp4(tmp5, obj2);
}
