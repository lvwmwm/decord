// Module ID: 20135
// Function ID: 20136
// Name: PendingIllustration
// Dependencies: [19, 21, 7052, 20136, 20137, 20138, 20139, 20140, 20141, 5360, 6051, 9349, 2]
// Exports: PendingIllustration

// Module 20135 (PendingIllustration)
import Fragment from "Fragment" /* 21 */;
import native from "native" /* 5360 */;
import FastImageDefault from "FastImage" /* 6051 */;
import react_native from "react-native" /* 7052 */;
import _mod9349 from "module_9349" /* 9349 */;
import react from "react" /* 19 */;
import "module_20136";
import "module_20137";
import "module_20138";
import "module_20139";
import "module_20140";
import metadata from "module_20141" /* 20141 */;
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
  const obj3 = _mod9349;
  return <tmp source={obj3.getIllustrationSource(theme, obj)} width={414.5} height={200} />;
}
