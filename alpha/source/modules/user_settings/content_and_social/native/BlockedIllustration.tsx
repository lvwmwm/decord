// Module ID: 16862
// Function ID: 16863
// Name: BlockedIllustration
// Dependencies: [19, 21, 6957, 16863, 16864, 16865, 16866, 16867, 16868, 5304, 5958, 9244, 2]
// Exports: BlockedIllustration

// Module 16862 (BlockedIllustration)
import Fragment from "Fragment" /* 21 */;
import native from "native" /* 5304 */;
import FastImageDefault from "FastImage" /* 5958 */;
import react_native from "react-native" /* 6957 */;
import _mod9244 from "module_9244" /* 9244 */;
import react from "react" /* 19 */;
import "module_16863";
import "module_16864";
import "module_16865";
import "module_16866";
import "module_16867";
import metadata from "module_16868" /* 16868 */;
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
  const obj3 = _mod9244;
  return <tmp source={obj3.getIllustrationSource(theme, obj)} width={433} height={231.5} />;
}
