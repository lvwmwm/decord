// Module ID: 16833
// Function ID: 16834
// Name: BlockedIllustration
// Dependencies: [19, 21, 6956, 16834, 16835, 16836, 16837, 16838, 16839, 5302, 5958, 9239, 2]
// Exports: BlockedIllustration

// Module 16833 (BlockedIllustration)
import Fragment from "Fragment" /* 21 */;
import native from "native" /* 5302 */;
import FastImageDefault from "FastImage" /* 5958 */;
import react_native from "react-native" /* 6956 */;
import _mod9239 from "module_9239" /* 9239 */;
import react from "react" /* 19 */;
import "module_16834";
import "module_16835";
import "module_16836";
import "module_16837";
import "module_16838";
import metadata from "module_16839" /* 16839 */;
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
  const obj3 = _mod9239;
  return <tmp source={obj3.getIllustrationSource(theme, obj)} width={433} height={231.5} />;
}
