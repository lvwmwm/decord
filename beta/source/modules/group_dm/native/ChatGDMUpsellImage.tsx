// Module ID: 12652
// Function ID: 12653
// Name: ChatGDMUpsellImage
// Dependencies: [19, 21, 12653, 12654, 6119, 7120, 2]
// Exports: ChatGDMUpsellImage

// Module 12652 (ChatGDMUpsellImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6119 */;
import react_native from "react-native" /* 7120 */;
import _modDef12653 from "module_12653" /* 12653 */;
import _modDef12654 from "module_12654" /* 12654 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef12653 };
obj[1] = obj2;
obj[2] = { uri: _modDef12653 };
({ uri: _modDef12653 });
obj[3] = { uri: _modDef12654 };
let closure_5 = { width: 275, height: 150 };
({ uri: _modDef12654 });
const result = size.fileFinishedImporting("modules/group_dm/native/ChatGDMUpsellImage.tsx");

export function ChatGDMUpsellImage(arg0) {
  let items;
  let obj2;
  let resizeMode;
  let style;
  ({ resizeMode, style } = arg0);
  obj = { fadeDuration: 0, source: obj2.getAssetSource(obj), style: items, resizeMode };
  FastImageDefault;
  obj2 = react_native;
  items = [closure_5, style];
  return <tmp fadeDuration={0} source={obj2.getAssetSource(obj)} style={items} resizeMode={resizeMode} />;
}
