// Module ID: 14755
// Function ID: 14756
// Name: TopPatternIllustration
// Dependencies: [19, 21, 7123, 14756, 14757, 14758, 14759, 14760, 14761, 5431, 6122, 9439, 2]
// Exports: TopPatternIllustration

// Module 14755 (TopPatternIllustration)
import Fragment from "Fragment" /* 21 */;
import native from "native" /* 5431 */;
import FastImageDefault from "FastImage" /* 6122 */;
import react_native from "react-native" /* 7123 */;
import _mod9439 from "module_9439" /* 9439 */;
import react from "react" /* 19 */;
import "module_14756";
import "module_14757";
import "module_14758";
import "module_14759";
import "module_14760";
import metadata from "module_14761" /* 14761 */;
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
  const obj3 = _mod9439;
  return <tmp source={obj3.getIllustrationSource(theme, obj)} width={375} height={301} />;
}
