// Module ID: 12195
// Function ID: 12196
// Name: ChatGDMUpsellImage
// Dependencies: [19, 21, 12196, 12197, 5958, 6957, 2]
// Exports: ChatGDMUpsellImage

// Module 12195 (ChatGDMUpsellImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5958 */;
import react_native from "react-native" /* 6957 */;
import _modDef12196 from "module_12196" /* 12196 */;
import _modDef12197 from "module_12197" /* 12197 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef12196 };
obj[1] = obj2;
obj[2] = { uri: _modDef12196 };
({ uri: _modDef12196 });
obj[3] = { uri: _modDef12197 };
let closure_5 = { width: 275, height: 150 };
({ uri: _modDef12197 });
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
