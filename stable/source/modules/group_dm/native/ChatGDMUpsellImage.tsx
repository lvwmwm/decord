// Module ID: 12075
// Function ID: 12076
// Name: ChatGDMUpsellImage
// Dependencies: [19, 21, 12076, 12077, 5906, 6902, 2]
// Exports: ChatGDMUpsellImage

// Module 12075 (ChatGDMUpsellImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5906 */;
import react_native from "react-native" /* 6902 */;
import _modDef12076 from "module_12076" /* 12076 */;
import _modDef12077 from "module_12077" /* 12077 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef12076 };
obj[1] = obj2;
obj[2] = { uri: _modDef12076 };
({ uri: _modDef12076 });
obj[3] = { uri: _modDef12077 };
let closure_5 = { width: 275, height: 150 };
({ uri: _modDef12077 });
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
