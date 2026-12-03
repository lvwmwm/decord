// Module ID: 11916
// Function ID: 11917
// Name: ChatGDMUpsellImage
// Dependencies: [19, 21, 11917, 11918, 5866, 6859, 2]
// Exports: ChatGDMUpsellImage

// Module 11916 (ChatGDMUpsellImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5866 */;
import react_native from "react-native" /* 6859 */;
import _modDef11917 from "module_11917" /* 11917 */;
import _modDef11918 from "module_11918" /* 11918 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef11917 };
obj[1] = obj2;
obj[2] = { uri: _modDef11917 };
({ uri: _modDef11917 });
obj[3] = { uri: _modDef11918 };
let closure_5 = { width: 275, height: 150 };
({ uri: _modDef11918 });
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
