// Module ID: 17297
// Function ID: 17298
// Name: BlockedIllustration
// Dependencies: [19, 21, 7120, 17298, 17299, 17300, 17301, 17302, 17303, 5429, 6119, 9435, 2]
// Exports: BlockedIllustration

// Module 17297 (BlockedIllustration)
import Fragment from "Fragment" /* 21 */;
import native from "native" /* 5429 */;
import FastImageDefault from "FastImage" /* 6119 */;
import react_native from "react-native" /* 7120 */;
import _mod9435 from "module_9435" /* 9435 */;
import react from "react" /* 19 */;
import "module_17298";
import "module_17299";
import "module_17300";
import "module_17301";
import "module_17302";
import metadata from "module_17303" /* 17303 */;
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
  const obj3 = _mod9435;
  return <tmp source={obj3.getIllustrationSource(theme, obj)} width={433} height={231.5} />;
}
