// Module ID: 12161
// Function ID: 12162
// Name: ChatGDMUpsellImage
// Dependencies: [19, 21, 12162, 12163, 5955, 6951, 2]
// Exports: ChatGDMUpsellImage

// Module 12161 (ChatGDMUpsellImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5955 */;
import react_native from "react-native" /* 6951 */;
import _modDef12162 from "module_12162" /* 12162 */;
import _modDef12163 from "module_12163" /* 12163 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef12162 };
obj[1] = obj2;
obj[2] = { uri: _modDef12162 };
({ uri: _modDef12162 });
obj[3] = { uri: _modDef12163 };
let closure_5 = { width: 275, height: 150 };
({ uri: _modDef12163 });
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
