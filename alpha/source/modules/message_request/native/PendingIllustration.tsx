// Module ID: 19743
// Function ID: 19744
// Name: PendingIllustration
// Dependencies: [19, 21, 6917, 19744, 19745, 19746, 19747, 19748, 19749, 5264, 5921, 9192, 2]
// Exports: PendingIllustration

// Module 19743 (PendingIllustration)
import Fragment from "Fragment" /* 21 */;
import native from "native" /* 5264 */;
import FastImageDefault from "FastImage" /* 5921 */;
import react_native from "react-native" /* 6917 */;
import _mod9192 from "module_9192" /* 9192 */;
import react from "react" /* 19 */;
import "module_19744";
import "module_19745";
import "module_19746";
import "module_19747";
import "module_19748";
import metadata from "module_19749" /* 19749 */;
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
  const obj3 = _mod9192;
  return <tmp source={obj3.getIllustrationSource(theme, obj)} width={414.5} height={200} />;
}
