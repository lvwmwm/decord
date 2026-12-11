// Module ID: 16814
// Function ID: 16815
// Name: BlockedIllustration
// Dependencies: [19, 21, 6951, 16815, 16816, 16817, 16818, 16819, 16820, 5298, 5955, 9228, 2]
// Exports: BlockedIllustration

// Module 16814 (BlockedIllustration)
import Fragment from "Fragment" /* 21 */;
import native from "native" /* 5298 */;
import FastImageDefault from "FastImage" /* 5955 */;
import react_native from "react-native" /* 6951 */;
import _mod9228 from "module_9228" /* 9228 */;
import react from "react" /* 19 */;
import "module_16815";
import "module_16816";
import "module_16817";
import "module_16818";
import "module_16819";
import metadata from "module_16820" /* 16820 */;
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
  const obj3 = _mod9228;
  return <tmp source={obj3.getIllustrationSource(theme, obj)} width={433} height={231.5} />;
}
