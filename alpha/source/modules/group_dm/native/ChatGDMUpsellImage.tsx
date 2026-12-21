// Module ID: 12538
// Function ID: 12539
// Name: ChatGDMUpsellImage
// Dependencies: [19, 21, 12539, 12540, 6023, 7024, 2]
// Exports: ChatGDMUpsellImage

// Module 12538 (ChatGDMUpsellImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6023 */;
import react_native from "react-native" /* 7024 */;
import _modDef12539 from "module_12539" /* 12539 */;
import _modDef12540 from "module_12540" /* 12540 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef12539 };
obj[1] = obj2;
obj[2] = { uri: _modDef12539 };
({ uri: _modDef12539 });
obj[3] = { uri: _modDef12540 };
let closure_5 = { width: 275, height: 150 };
({ uri: _modDef12540 });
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
