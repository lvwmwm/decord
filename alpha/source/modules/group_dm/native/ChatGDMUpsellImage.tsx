// Module ID: 12118
// Function ID: 12119
// Name: ChatGDMUpsellImage
// Dependencies: [19, 21, 12119, 12120, 5921, 6917, 2]
// Exports: ChatGDMUpsellImage

// Module 12118 (ChatGDMUpsellImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5921 */;
import react_native from "react-native" /* 6917 */;
import _modDef12119 from "module_12119" /* 12119 */;
import _modDef12120 from "module_12120" /* 12120 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef12119 };
obj[1] = obj2;
obj[2] = { uri: _modDef12119 };
({ uri: _modDef12119 });
obj[3] = { uri: _modDef12120 };
let closure_5 = { width: 275, height: 150 };
({ uri: _modDef12120 });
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
