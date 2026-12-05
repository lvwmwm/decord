// Module ID: 12036
// Function ID: 12037
// Name: ChatGDMUpsellImage
// Dependencies: [19, 21, 12037, 12038, 5903, 6899, 2]
// Exports: ChatGDMUpsellImage

// Module 12036 (ChatGDMUpsellImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5903 */;
import react_native from "react-native" /* 6899 */;
import _modDef12037 from "module_12037" /* 12037 */;
import _modDef12038 from "module_12038" /* 12038 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef12037 };
obj[1] = obj2;
obj[2] = { uri: _modDef12037 };
({ uri: _modDef12037 });
obj[3] = { uri: _modDef12038 };
let closure_5 = { width: 275, height: 150 };
({ uri: _modDef12038 });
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
