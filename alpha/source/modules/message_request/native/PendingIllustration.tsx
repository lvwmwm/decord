// Module ID: 20019
// Function ID: 20020
// Name: PendingIllustration
// Dependencies: [19, 21, 7027, 20020, 20021, 20022, 20023, 20024, 20025, 5370, 6027, 9323, 2]
// Exports: PendingIllustration

// Module 20019 (PendingIllustration)
import Fragment from "Fragment" /* 21 */;
import native from "native" /* 5370 */;
import FastImageDefault from "FastImage" /* 6027 */;
import react_native from "react-native" /* 7027 */;
import _mod9323 from "module_9323" /* 9323 */;
import react from "react" /* 19 */;
import "module_20020";
import "module_20021";
import "module_20022";
import "module_20023";
import "module_20024";
import metadata from "module_20025" /* 20025 */;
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
  const obj3 = _mod9323;
  return <tmp source={obj3.getIllustrationSource(theme, obj)} width={414.5} height={200} />;
}
