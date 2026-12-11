// Module ID: 19790
// Function ID: 19791
// Name: PendingIllustration
// Dependencies: [19, 21, 6951, 19791, 19792, 19793, 19794, 19795, 19796, 5298, 5955, 9228, 2]
// Exports: PendingIllustration

// Module 19790 (PendingIllustration)
import Fragment from "Fragment" /* 21 */;
import native from "native" /* 5298 */;
import FastImageDefault from "FastImage" /* 5955 */;
import react_native from "react-native" /* 6951 */;
import _mod9228 from "module_9228" /* 9228 */;
import react from "react" /* 19 */;
import "module_19791";
import "module_19792";
import "module_19793";
import "module_19794";
import "module_19795";
import metadata from "module_19796" /* 19796 */;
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
  const obj3 = _mod9228;
  return <tmp source={obj3.getIllustrationSource(theme, obj)} width={414.5} height={200} />;
}
