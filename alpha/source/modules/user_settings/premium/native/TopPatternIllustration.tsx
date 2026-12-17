// Module ID: 14314
// Function ID: 14315
// Name: TopPatternIllustration
// Dependencies: [19, 21, 7042, 14315, 14316, 14317, 14318, 14319, 14320, 5375, 6042, 9333, 2]
// Exports: TopPatternIllustration

// Module 14314 (TopPatternIllustration)
import Fragment from "Fragment" /* 21 */;
import native from "native" /* 5375 */;
import FastImageDefault from "FastImage" /* 6042 */;
import react_native from "react-native" /* 7042 */;
import _mod9333 from "module_9333" /* 9333 */;
import react from "react" /* 19 */;
import "module_14315";
import "module_14316";
import "module_14317";
import "module_14318";
import "module_14319";
import metadata from "module_14320" /* 14320 */;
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
const jsx = Fragment.jsx;
let obj = { dark, darker: dark, light: dark };
const result = size.fileFinishedImporting("modules/user_settings/premium/native/TopPatternIllustration.tsx");

export function TopPatternIllustration(arg0) {
  obj = native;
  const theme = obj.useThemeContext().theme;
  FastImageDefault;
  const merged = Object.assign(arg0);
  const obj3 = _mod9333;
  return <tmp source={obj3.getIllustrationSource(theme, obj)} width={375} height={301} />;
}
