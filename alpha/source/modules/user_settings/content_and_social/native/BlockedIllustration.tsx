// Module ID: 16771
// Function ID: 16772
// Name: BlockedIllustration
// Dependencies: [19, 21, 6917, 16772, 16773, 16774, 16775, 16776, 16777, 5264, 5921, 9192, 2]
// Exports: BlockedIllustration

// Module 16771 (BlockedIllustration)
import Fragment from "Fragment" /* 21 */;
import native from "native" /* 5264 */;
import FastImageDefault from "FastImage" /* 5921 */;
import react_native from "react-native" /* 6917 */;
import _mod9192 from "module_9192" /* 9192 */;
import react from "react" /* 19 */;
import "module_16772";
import "module_16773";
import "module_16774";
import "module_16775";
import "module_16776";
import metadata from "module_16777" /* 16777 */;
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
const result = size.fileFinishedImporting("modules/user_settings/content_and_social/native/BlockedIllustration.tsx");

export function BlockedIllustration(arg0) {
  obj = native;
  const theme = obj.useThemeContext().theme;
  FastImageDefault;
  const merged = Object.assign(arg0);
  const obj3 = _mod9192;
  return <tmp source={obj3.getIllustrationSource(theme, obj)} width={433} height={231.5} />;
}
