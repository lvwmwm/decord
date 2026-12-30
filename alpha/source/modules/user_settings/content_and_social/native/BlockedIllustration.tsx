// Module ID: 17429
// Function ID: 17430
// Name: BlockedIllustration
// Dependencies: [19, 21, 7123, 17430, 17431, 17432, 17433, 17434, 17435, 5431, 6122, 9439, 2]
// Exports: BlockedIllustration

// Module 17429 (BlockedIllustration)
import Fragment from "Fragment" /* 21 */;
import native from "native" /* 5431 */;
import FastImageDefault from "FastImage" /* 6122 */;
import react_native from "react-native" /* 7123 */;
import _mod9439 from "module_9439" /* 9439 */;
import react from "react" /* 19 */;
import "module_17430";
import "module_17431";
import "module_17432";
import "module_17433";
import "module_17434";
import metadata from "module_17435" /* 17435 */;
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
  const obj3 = _mod9439;
  return <tmp source={obj3.getIllustrationSource(theme, obj)} width={433} height={231.5} />;
}
