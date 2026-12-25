// Module ID: 17312
// Function ID: 17313
// Name: BlockedIllustration
// Dependencies: [19, 21, 7122, 17313, 17314, 17315, 17316, 17317, 17318, 5431, 6121, 9440, 2]
// Exports: BlockedIllustration

// Module 17312 (BlockedIllustration)
import Fragment from "Fragment" /* 21 */;
import native from "native" /* 5431 */;
import FastImageDefault from "FastImage" /* 6121 */;
import react_native from "react-native" /* 7122 */;
import _mod9440 from "module_9440" /* 9440 */;
import react from "react" /* 19 */;
import "module_17313";
import "module_17314";
import "module_17315";
import "module_17316";
import "module_17317";
import metadata from "module_17318" /* 17318 */;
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
  const obj3 = _mod9440;
  return <tmp source={obj3.getIllustrationSource(theme, obj)} width={433} height={231.5} />;
}
