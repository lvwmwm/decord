// Module ID: 14577
// Function ID: 14578
// Name: TopPatternIllustration
// Dependencies: [19, 21, 7120, 14578, 14579, 14580, 14581, 14582, 14583, 5429, 6119, 9435, 2]
// Exports: TopPatternIllustration

// Module 14577 (TopPatternIllustration)
import Fragment from "Fragment" /* 21 */;
import native from "native" /* 5429 */;
import FastImageDefault from "FastImage" /* 6119 */;
import react_native from "react-native" /* 7120 */;
import _mod9435 from "module_9435" /* 9435 */;
import react from "react" /* 19 */;
import "module_14578";
import "module_14579";
import "module_14580";
import "module_14581";
import "module_14582";
import metadata from "module_14583" /* 14583 */;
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
  const obj3 = _mod9435;
  return <tmp source={obj3.getIllustrationSource(theme, obj)} width={375} height={301} />;
}
