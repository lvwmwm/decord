// Module ID: 20014
// Function ID: 20015
// Name: PendingIllustration
// Dependencies: [19, 21, 7027, 20015, 20016, 20017, 20018, 20019, 20020, 5370, 6027, 9321, 2]
// Exports: PendingIllustration

// Module 20014 (PendingIllustration)
import Fragment from "Fragment" /* 21 */;
import native from "native" /* 5370 */;
import FastImageDefault from "FastImage" /* 6027 */;
import react_native from "react-native" /* 7027 */;
import _mod9321 from "module_9321" /* 9321 */;
import react from "react" /* 19 */;
import "module_20015";
import "module_20016";
import "module_20017";
import "module_20018";
import "module_20019";
import metadata from "module_20020" /* 20020 */;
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
  const obj3 = _mod9321;
  return <tmp source={obj3.getIllustrationSource(theme, obj)} width={414.5} height={200} />;
}
