// Module ID: 20237
// Function ID: 20238
// Name: PendingIllustration
// Dependencies: [19, 21, 7122, 20238, 20239, 20240, 20241, 20242, 20243, 5431, 6121, 9440, 2]
// Exports: PendingIllustration

// Module 20237 (PendingIllustration)
import Fragment from "Fragment" /* 21 */;
import native from "native" /* 5431 */;
import FastImageDefault from "FastImage" /* 6121 */;
import react_native from "react-native" /* 7122 */;
import _mod9440 from "module_9440" /* 9440 */;
import react from "react" /* 19 */;
import "module_20238";
import "module_20239";
import "module_20240";
import "module_20241";
import "module_20242";
import metadata from "module_20243" /* 20243 */;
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
  const obj3 = _mod9440;
  return <tmp source={obj3.getIllustrationSource(theme, obj)} width={414.5} height={200} />;
}
