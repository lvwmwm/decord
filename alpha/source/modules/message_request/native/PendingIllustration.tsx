// Module ID: 20221
// Function ID: 20222
// Name: PendingIllustration
// Dependencies: [19, 21, 7122, 20222, 20223, 20224, 20225, 20226, 20227, 5431, 6121, 9437, 2]
// Exports: PendingIllustration

// Module 20221 (PendingIllustration)
import Fragment from "Fragment" /* 21 */;
import native from "native" /* 5431 */;
import FastImageDefault from "FastImage" /* 6121 */;
import react_native from "react-native" /* 7122 */;
import _mod9437 from "module_9437" /* 9437 */;
import react from "react" /* 19 */;
import "module_20222";
import "module_20223";
import "module_20224";
import "module_20225";
import "module_20226";
import metadata from "module_20227" /* 20227 */;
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
  const obj3 = _mod9437;
  return <tmp source={obj3.getIllustrationSource(theme, obj)} width={414.5} height={200} />;
}
