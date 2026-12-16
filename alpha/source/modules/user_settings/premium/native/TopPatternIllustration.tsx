// Module ID: 14279
// Function ID: 14280
// Name: TopPatternIllustration
// Dependencies: [19, 21, 7027, 14280, 14281, 14282, 14283, 14284, 14285, 5370, 6027, 9323, 2]
// Exports: TopPatternIllustration

// Module 14279 (TopPatternIllustration)
import Fragment from "Fragment" /* 21 */;
import native from "native" /* 5370 */;
import FastImageDefault from "FastImage" /* 6027 */;
import react_native from "react-native" /* 7027 */;
import _mod9323 from "module_9323" /* 9323 */;
import react from "react" /* 19 */;
import "module_14280";
import "module_14281";
import "module_14282";
import "module_14283";
import "module_14284";
import metadata from "module_14285" /* 14285 */;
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
  const obj3 = _mod9323;
  return <tmp source={obj3.getIllustrationSource(theme, obj)} width={375} height={301} />;
}
