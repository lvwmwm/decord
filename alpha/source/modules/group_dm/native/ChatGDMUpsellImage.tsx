// Module ID: 12738
// Function ID: 12739
// Name: ChatGDMUpsellImage
// Dependencies: [19, 21, 12739, 12740, 6122, 7123, 2]
// Exports: ChatGDMUpsellImage

// Module 12738 (ChatGDMUpsellImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6122 */;
import react_native from "react-native" /* 7123 */;
import _modDef12739 from "module_12739" /* 12739 */;
import _modDef12740 from "module_12740" /* 12740 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef12739 };
obj[1] = obj2;
obj[2] = { uri: _modDef12739 };
({ uri: _modDef12739 });
obj[3] = { uri: _modDef12740 };
let closure_5 = { width: 275, height: 150 };
({ uri: _modDef12740 });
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
