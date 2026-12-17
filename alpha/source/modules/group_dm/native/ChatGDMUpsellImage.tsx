// Module ID: 12336
// Function ID: 12337
// Name: ChatGDMUpsellImage
// Dependencies: [19, 21, 12337, 12338, 6042, 7042, 2]
// Exports: ChatGDMUpsellImage

// Module 12336 (ChatGDMUpsellImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6042 */;
import react_native from "react-native" /* 7042 */;
import _modDef12337 from "module_12337" /* 12337 */;
import _modDef12338 from "module_12338" /* 12338 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef12337 };
obj[1] = obj2;
obj[2] = { uri: _modDef12337 };
({ uri: _modDef12337 });
obj[3] = { uri: _modDef12338 };
let closure_5 = { width: 275, height: 150 };
({ uri: _modDef12338 });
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
