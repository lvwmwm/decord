// Module ID: 11984
// Function ID: 11985
// Name: ChatGDMUpsellImage
// Dependencies: [19, 21, 11985, 11986, 5930, 6926, 2]
// Exports: ChatGDMUpsellImage

// Module 11984 (ChatGDMUpsellImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5930 */;
import react_native from "react-native" /* 6926 */;
import _modDef11985 from "module_11985" /* 11985 */;
import _modDef11986 from "module_11986" /* 11986 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef11985 };
obj[1] = obj2;
obj[2] = { uri: _modDef11985 };
({ uri: _modDef11985 });
obj[3] = { uri: _modDef11986 };
let closure_5 = { width: 275, height: 150 };
({ uri: _modDef11986 });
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
