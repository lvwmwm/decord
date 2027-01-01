// Module ID: 12879
// Function ID: 12880
// Name: ChatGDMUpsellImage
// Dependencies: [19, 21, 12880, 12881, 6122, 7123, 2]
// Exports: ChatGDMUpsellImage

// Module 12879 (ChatGDMUpsellImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6122 */;
import react_native from "react-native" /* 7123 */;
import _modDef12880 from "module_12880" /* 12880 */;
import _modDef12881 from "module_12881" /* 12881 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef12880 };
obj[1] = obj2;
obj[2] = { uri: _modDef12880 };
({ uri: _modDef12880 });
obj[3] = { uri: _modDef12881 };
let closure_5 = { width: 275, height: 150 };
({ uri: _modDef12881 });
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
