// Module ID: 12073
// Function ID: 12074
// Name: ChatGDMUpsellImage
// Dependencies: [19, 21, 12074, 12075, 5904, 6900, 2]
// Exports: ChatGDMUpsellImage

// Module 12073 (ChatGDMUpsellImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5904 */;
import react_native from "react-native" /* 6900 */;
import _modDef12074 from "module_12074" /* 12074 */;
import _modDef12075 from "module_12075" /* 12075 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef12074 };
obj[1] = obj2;
obj[2] = { uri: _modDef12074 };
({ uri: _modDef12074 });
obj[3] = { uri: _modDef12075 };
let closure_5 = { width: 275, height: 150 };
({ uri: _modDef12075 });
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
