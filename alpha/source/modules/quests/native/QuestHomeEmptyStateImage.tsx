// Module ID: 16879
// Function ID: 16880
// Name: QuestHomeEmptyStateImage
// Dependencies: [19, 21, 16880, 16881, 5930, 6924, 2]
// Exports: QuestHomeEmptyStateImage

// Module 16879 (QuestHomeEmptyStateImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5930 */;
import react_native from "react-native" /* 6924 */;
import _modDef16880 from "module_16880" /* 16880 */;
import _modDef16881 from "module_16881" /* 16881 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef16880 };
obj[1] = obj2;
obj[2] = { uri: _modDef16880 };
({ uri: _modDef16880 });
obj[3] = { uri: _modDef16881 };
let closure_5 = { width: 375, height: 229 };
({ uri: _modDef16881 });
const result = size.fileFinishedImporting("modules/quests/native/QuestHomeEmptyStateImage.tsx");

export function QuestHomeEmptyStateImage(arg0) {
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
