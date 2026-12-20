// Module ID: 14415
// Function ID: 14416
// Name: TopPatternIllustration
// Dependencies: [19, 21, 7024, 14416, 14417, 14418, 14419, 14420, 14421, 5332, 6023, 9321, 2]
// Exports: TopPatternIllustration

// Module 14415 (TopPatternIllustration)
import Fragment from "Fragment" /* 21 */;
import native from "native" /* 5332 */;
import FastImageDefault from "FastImage" /* 6023 */;
import react_native from "react-native" /* 7024 */;
import _mod9321 from "module_9321" /* 9321 */;
import react from "react" /* 19 */;
import "module_14416";
import "module_14417";
import "module_14418";
import "module_14419";
import "module_14420";
import metadata from "module_14421" /* 14421 */;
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
  const obj3 = _mod9321;
  return <tmp source={obj3.getIllustrationSource(theme, obj)} width={375} height={301} />;
}
