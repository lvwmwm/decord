// Module ID: 17118
// Function ID: 17119
// Name: BlockedIllustration
// Dependencies: [19, 21, 7052, 17119, 17120, 17121, 17122, 17123, 17124, 5360, 6051, 9349, 2]
// Exports: BlockedIllustration

// Module 17118 (BlockedIllustration)
import Fragment from "Fragment" /* 21 */;
import native from "native" /* 5360 */;
import FastImageDefault from "FastImage" /* 6051 */;
import react_native from "react-native" /* 7052 */;
import _mod9349 from "module_9349" /* 9349 */;
import react from "react" /* 19 */;
import "module_17119";
import "module_17120";
import "module_17121";
import "module_17122";
import "module_17123";
import metadata from "module_17124" /* 17124 */;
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
  const obj3 = _mod9349;
  return <tmp source={obj3.getIllustrationSource(theme, obj)} width={433} height={231.5} />;
}
