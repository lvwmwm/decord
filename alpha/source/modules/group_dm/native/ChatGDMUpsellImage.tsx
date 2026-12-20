// Module ID: 12495
// Function ID: 12496
// Name: ChatGDMUpsellImage
// Dependencies: [19, 21, 12496, 12497, 6023, 7024, 2]
// Exports: ChatGDMUpsellImage

// Module 12495 (ChatGDMUpsellImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6023 */;
import react_native from "react-native" /* 7024 */;
import _modDef12496 from "module_12496" /* 12496 */;
import _modDef12497 from "module_12497" /* 12497 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef12496 };
obj[1] = obj2;
obj[2] = { uri: _modDef12496 };
({ uri: _modDef12496 });
obj[3] = { uri: _modDef12497 };
let closure_5 = { width: 275, height: 150 };
({ uri: _modDef12497 });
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
