// Module ID: 12083
// Function ID: 12084
// Name: ChatGDMUpsellImage
// Dependencies: [19, 21, 12084, 12085, 5907, 6903, 2]
// Exports: ChatGDMUpsellImage

// Module 12083 (ChatGDMUpsellImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5907 */;
import react_native from "react-native" /* 6903 */;
import _modDef12084 from "module_12084" /* 12084 */;
import _modDef12085 from "module_12085" /* 12085 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef12084 };
obj[1] = obj2;
obj[2] = { uri: _modDef12084 };
({ uri: _modDef12084 });
obj[3] = { uri: _modDef12085 };
let closure_5 = { width: 275, height: 150 };
({ uri: _modDef12085 });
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
