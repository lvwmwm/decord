// Module ID: 19887
// Function ID: 19888
// Name: PendingIllustration
// Dependencies: [19, 21, 6957, 19888, 19889, 19890, 19891, 19892, 19893, 5304, 5958, 9244, 2]
// Exports: PendingIllustration

// Module 19887 (PendingIllustration)
import Fragment from "Fragment" /* 21 */;
import native from "native" /* 5304 */;
import FastImageDefault from "FastImage" /* 5958 */;
import react_native from "react-native" /* 6957 */;
import _mod9244 from "module_9244" /* 9244 */;
import react from "react" /* 19 */;
import "module_19888";
import "module_19889";
import "module_19890";
import "module_19891";
import "module_19892";
import metadata from "module_19893" /* 19893 */;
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
  const obj3 = _mod9244;
  return <tmp source={obj3.getIllustrationSource(theme, obj)} width={414.5} height={200} />;
}
