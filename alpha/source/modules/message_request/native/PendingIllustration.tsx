// Module ID: 20304
// Function ID: 20305
// Name: PendingIllustration
// Dependencies: [19, 21, 7123, 20305, 20306, 20307, 20308, 20309, 20310, 5431, 6122, 9439, 2]
// Exports: PendingIllustration

// Module 20304 (PendingIllustration)
import Fragment from "Fragment" /* 21 */;
import native from "native" /* 5431 */;
import FastImageDefault from "FastImage" /* 6122 */;
import react_native from "react-native" /* 7123 */;
import _mod9439 from "module_9439" /* 9439 */;
import react from "react" /* 19 */;
import "module_20305";
import "module_20306";
import "module_20307";
import "module_20308";
import "module_20309";
import metadata from "module_20310" /* 20310 */;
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
  const obj3 = _mod9439;
  return <tmp source={obj3.getIllustrationSource(theme, obj)} width={414.5} height={200} />;
}
