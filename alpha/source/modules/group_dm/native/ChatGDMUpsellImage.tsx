// Module ID: 11983
// Function ID: 11984
// Name: ChatGDMUpsellImage
// Dependencies: [19, 21, 11984, 11985, 5930, 6924, 2]
// Exports: ChatGDMUpsellImage

// Module 11983 (ChatGDMUpsellImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5930 */;
import react_native from "react-native" /* 6924 */;
import _modDef11984 from "module_11984" /* 11984 */;
import _modDef11985 from "module_11985" /* 11985 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef11984 };
obj[1] = obj2;
obj[2] = { uri: _modDef11984 };
({ uri: _modDef11984 });
obj[3] = { uri: _modDef11985 };
let closure_5 = { width: 275, height: 150 };
({ uri: _modDef11985 });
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
