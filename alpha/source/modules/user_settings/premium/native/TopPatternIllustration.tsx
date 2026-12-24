// Module ID: 14588
// Function ID: 14589
// Name: TopPatternIllustration
// Dependencies: [19, 21, 7122, 14589, 14590, 14591, 14592, 14593, 14594, 5431, 6121, 9440, 2]
// Exports: TopPatternIllustration

// Module 14588 (TopPatternIllustration)
import Fragment from "Fragment" /* 21 */;
import native from "native" /* 5431 */;
import FastImageDefault from "FastImage" /* 6121 */;
import react_native from "react-native" /* 7122 */;
import _mod9440 from "module_9440" /* 9440 */;
import react from "react" /* 19 */;
import "module_14589";
import "module_14590";
import "module_14591";
import "module_14592";
import "module_14593";
import metadata from "module_14594" /* 14594 */;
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
  const obj3 = _mod9440;
  return <tmp source={obj3.getIllustrationSource(theme, obj)} width={375} height={301} />;
}
