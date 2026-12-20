// Module ID: 17177
// Function ID: 17178
// Name: BlockedIllustration
// Dependencies: [19, 21, 7024, 17178, 17179, 17180, 17181, 17182, 17183, 5332, 6023, 9321, 2]
// Exports: BlockedIllustration

// Module 17177 (BlockedIllustration)
import Fragment from "Fragment" /* 21 */;
import native from "native" /* 5332 */;
import FastImageDefault from "FastImage" /* 6023 */;
import react_native from "react-native" /* 7024 */;
import _mod9321 from "module_9321" /* 9321 */;
import react from "react" /* 19 */;
import "module_17178";
import "module_17179";
import "module_17180";
import "module_17181";
import "module_17182";
import metadata from "module_17183" /* 17183 */;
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
  const obj3 = _mod9321;
  return <tmp source={obj3.getIllustrationSource(theme, obj)} width={433} height={231.5} />;
}
