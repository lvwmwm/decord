// Module ID: 20219
// Function ID: 20220
// Name: PendingIllustration
// Dependencies: [19, 21, 7120, 20220, 20221, 20222, 20223, 20224, 20225, 5429, 6119, 9435, 2]
// Exports: PendingIllustration

// Module 20219 (PendingIllustration)
import Fragment from "Fragment" /* 21 */;
import native from "native" /* 5429 */;
import FastImageDefault from "FastImage" /* 6119 */;
import react_native from "react-native" /* 7120 */;
import _mod9435 from "module_9435" /* 9435 */;
import react from "react" /* 19 */;
import "module_20220";
import "module_20221";
import "module_20222";
import "module_20223";
import "module_20224";
import metadata from "module_20225" /* 20225 */;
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
const result = size.fileFinishedImporting("modules/message_request/native/PendingIllustration.tsx");

export function PendingIllustration(arg0) {
  obj = native;
  const theme = obj.useThemeContext().theme;
  FastImageDefault;
  const merged = Object.assign(arg0);
  const obj3 = _mod9435;
  return <tmp source={obj3.getIllustrationSource(theme, obj)} width={414.5} height={200} />;
}
