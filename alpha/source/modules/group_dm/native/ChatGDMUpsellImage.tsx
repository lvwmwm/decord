// Module ID: 12323
// Function ID: 12324
// Name: ChatGDMUpsellImage
// Dependencies: [19, 21, 12324, 12325, 6027, 7027, 2]
// Exports: ChatGDMUpsellImage

// Module 12323 (ChatGDMUpsellImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6027 */;
import react_native from "react-native" /* 7027 */;
import _modDef12324 from "module_12324" /* 12324 */;
import _modDef12325 from "module_12325" /* 12325 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef12324 };
obj[1] = obj2;
obj[2] = { uri: _modDef12324 };
({ uri: _modDef12324 });
obj[3] = { uri: _modDef12325 };
let closure_5 = { width: 275, height: 150 };
({ uri: _modDef12325 });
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
