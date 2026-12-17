// Module ID: 20050
// Function ID: 20051
// Name: PendingIllustration
// Dependencies: [19, 21, 7042, 20051, 20052, 20053, 20054, 20055, 20056, 5375, 6042, 9333, 2]
// Exports: PendingIllustration

// Module 20050 (PendingIllustration)
import Fragment from "Fragment" /* 21 */;
import native from "native" /* 5375 */;
import FastImageDefault from "FastImage" /* 6042 */;
import react_native from "react-native" /* 7042 */;
import _mod9333 from "module_9333" /* 9333 */;
import react from "react" /* 19 */;
import "module_20051";
import "module_20052";
import "module_20053";
import "module_20054";
import "module_20055";
import metadata from "module_20056" /* 20056 */;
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
  const obj3 = _mod9333;
  return <tmp source={obj3.getIllustrationSource(theme, obj)} width={414.5} height={200} />;
}
