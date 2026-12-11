// Module ID: 19821
// Function ID: 19822
// Name: PendingIllustration
// Dependencies: [19, 21, 6956, 19822, 19823, 19824, 19825, 19826, 19827, 5302, 5958, 9239, 2]
// Exports: PendingIllustration

// Module 19821 (PendingIllustration)
import Fragment from "Fragment" /* 21 */;
import native from "native" /* 5302 */;
import FastImageDefault from "FastImage" /* 5958 */;
import react_native from "react-native" /* 6956 */;
import _mod9239 from "module_9239" /* 9239 */;
import react from "react" /* 19 */;
import "module_19822";
import "module_19823";
import "module_19824";
import "module_19825";
import "module_19826";
import metadata from "module_19827" /* 19827 */;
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
  const obj3 = _mod9239;
  return <tmp source={obj3.getIllustrationSource(theme, obj)} width={414.5} height={200} />;
}
