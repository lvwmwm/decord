// Module ID: 12366
// Function ID: 12367
// Name: ChatGDMUpsellImage
// Dependencies: [19, 21, 12367, 12368, 6051, 7052, 2]
// Exports: ChatGDMUpsellImage

// Module 12366 (ChatGDMUpsellImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6051 */;
import react_native from "react-native" /* 7052 */;
import _modDef12367 from "module_12367" /* 12367 */;
import _modDef12368 from "module_12368" /* 12368 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef12367 };
obj[1] = obj2;
obj[2] = { uri: _modDef12367 };
({ uri: _modDef12367 });
obj[3] = { uri: _modDef12368 };
let closure_5 = { width: 275, height: 150 };
({ uri: _modDef12368 });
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
