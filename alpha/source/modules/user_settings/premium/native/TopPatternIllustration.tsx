// Module ID: 14345
// Function ID: 14346
// Name: TopPatternIllustration
// Dependencies: [19, 21, 7052, 14346, 14347, 14348, 14349, 14350, 14351, 5360, 6051, 9349, 2]
// Exports: TopPatternIllustration

// Module 14345 (TopPatternIllustration)
import Fragment from "Fragment" /* 21 */;
import native from "native" /* 5360 */;
import FastImageDefault from "FastImage" /* 6051 */;
import react_native from "react-native" /* 7052 */;
import _mod9349 from "module_9349" /* 9349 */;
import react from "react" /* 19 */;
import "module_14346";
import "module_14347";
import "module_14348";
import "module_14349";
import "module_14350";
import metadata from "module_14351" /* 14351 */;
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
  const obj3 = _mod9349;
  return <tmp source={obj3.getIllustrationSource(theme, obj)} width={375} height={301} />;
}
