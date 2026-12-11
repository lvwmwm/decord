// Module ID: 12176
// Function ID: 12177
// Name: ChatGDMUpsellImage
// Dependencies: [19, 21, 12177, 12178, 5958, 6956, 2]
// Exports: ChatGDMUpsellImage

// Module 12176 (ChatGDMUpsellImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5958 */;
import react_native from "react-native" /* 6956 */;
import _modDef12177 from "module_12177" /* 12177 */;
import _modDef12178 from "module_12178" /* 12178 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef12177 };
obj[1] = obj2;
obj[2] = { uri: _modDef12177 };
({ uri: _modDef12177 });
obj[3] = { uri: _modDef12178 };
let closure_5 = { width: 275, height: 150 };
({ uri: _modDef12178 });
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
