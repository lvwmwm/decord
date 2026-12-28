// Module ID: 12662
// Function ID: 12663
// Name: ChatGDMUpsellImage
// Dependencies: [19, 21, 12663, 12664, 6121, 7122, 2]
// Exports: ChatGDMUpsellImage

// Module 12662 (ChatGDMUpsellImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6121 */;
import react_native from "react-native" /* 7122 */;
import _modDef12663 from "module_12663" /* 12663 */;
import _modDef12664 from "module_12664" /* 12664 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef12663 };
obj[1] = obj2;
obj[2] = { uri: _modDef12663 };
({ uri: _modDef12663 });
obj[3] = { uri: _modDef12664 };
let closure_5 = { width: 275, height: 150 };
({ uri: _modDef12664 });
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
