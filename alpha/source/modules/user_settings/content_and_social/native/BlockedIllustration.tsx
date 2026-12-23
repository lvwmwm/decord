// Module ID: 17299
// Function ID: 17300
// Name: BlockedIllustration
// Dependencies: [19, 21, 7122, 17300, 17301, 17302, 17303, 17304, 17305, 5431, 6121, 9437, 2]
// Exports: BlockedIllustration

// Module 17299 (BlockedIllustration)
import Fragment from "Fragment" /* 21 */;
import native from "native" /* 5431 */;
import FastImageDefault from "FastImage" /* 6121 */;
import react_native from "react-native" /* 7122 */;
import _mod9437 from "module_9437" /* 9437 */;
import react from "react" /* 19 */;
import "module_17300";
import "module_17301";
import "module_17302";
import "module_17303";
import "module_17304";
import metadata from "module_17305" /* 17305 */;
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
  const obj3 = _mod9437;
  return <tmp source={obj3.getIllustrationSource(theme, obj)} width={433} height={231.5} />;
}
