// Module ID: 12325
// Function ID: 12326
// Name: ChatGDMUpsellImage
// Dependencies: [19, 21, 12326, 12327, 6027, 7027, 2]
// Exports: ChatGDMUpsellImage

// Module 12325 (ChatGDMUpsellImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6027 */;
import react_native from "react-native" /* 7027 */;
import _modDef12326 from "module_12326" /* 12326 */;
import _modDef12327 from "module_12327" /* 12327 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef12326 };
obj[1] = obj2;
obj[2] = { uri: _modDef12326 };
({ uri: _modDef12326 });
obj[3] = { uri: _modDef12327 };
let closure_5 = { width: 275, height: 150 };
({ uri: _modDef12327 });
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
