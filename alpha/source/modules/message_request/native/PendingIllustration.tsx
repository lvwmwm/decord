// Module ID: 20242
// Function ID: 20243
// Name: PendingIllustration
// Dependencies: [19, 21, 7122, 20243, 20244, 20245, 20246, 20247, 20248, 5431, 6121, 9441, 2]
// Exports: PendingIllustration

// Module 20242 (PendingIllustration)
import Fragment from "Fragment" /* 21 */;
import native from "native" /* 5431 */;
import FastImageDefault from "FastImage" /* 6121 */;
import react_native from "react-native" /* 7122 */;
import _mod9441 from "module_9441" /* 9441 */;
import react from "react" /* 19 */;
import "module_20243";
import "module_20244";
import "module_20245";
import "module_20246";
import "module_20247";
import metadata from "module_20248" /* 20248 */;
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
  const obj3 = _mod9441;
  return <tmp source={obj3.getIllustrationSource(theme, obj)} width={414.5} height={200} />;
}
