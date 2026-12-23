// Module ID: 12654
// Function ID: 12655
// Name: ChatGDMUpsellImage
// Dependencies: [19, 21, 12655, 12656, 6121, 7122, 2]
// Exports: ChatGDMUpsellImage

// Module 12654 (ChatGDMUpsellImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6121 */;
import react_native from "react-native" /* 7122 */;
import _modDef12655 from "module_12655" /* 12655 */;
import _modDef12656 from "module_12656" /* 12656 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef12655 };
obj[1] = obj2;
obj[2] = { uri: _modDef12655 };
({ uri: _modDef12655 });
obj[3] = { uri: _modDef12656 };
let closure_5 = { width: 275, height: 150 };
({ uri: _modDef12656 });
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
