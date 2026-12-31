// Module ID: 12868
// Function ID: 12869
// Name: ChatGDMUpsellImage
// Dependencies: [19, 21, 12869, 12870, 6122, 7123, 2]
// Exports: ChatGDMUpsellImage

// Module 12868 (ChatGDMUpsellImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6122 */;
import react_native from "react-native" /* 7123 */;
import _modDef12869 from "module_12869" /* 12869 */;
import _modDef12870 from "module_12870" /* 12870 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef12869 };
obj[1] = obj2;
obj[2] = { uri: _modDef12869 };
({ uri: _modDef12869 });
obj[3] = { uri: _modDef12870 };
let closure_5 = { width: 275, height: 150 };
({ uri: _modDef12870 });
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
