// Module ID: 17368
// Function ID: 17369
// Name: BlockedIllustration
// Dependencies: [19, 21, 7123, 17369, 17370, 17371, 17372, 17373, 17374, 5431, 6122, 9441, 2]
// Exports: BlockedIllustration

// Module 17368 (BlockedIllustration)
import Fragment from "Fragment" /* 21 */;
import native from "native" /* 5431 */;
import FastImageDefault from "FastImage" /* 6122 */;
import react_native from "react-native" /* 7123 */;
import _mod9441 from "module_9441" /* 9441 */;
import react from "react" /* 19 */;
import "module_17369";
import "module_17370";
import "module_17371";
import "module_17372";
import "module_17373";
import metadata from "module_17374" /* 17374 */;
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
  const obj3 = _mod9441;
  return <tmp source={obj3.getIllustrationSource(theme, obj)} width={433} height={231.5} />;
}
