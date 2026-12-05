// Module ID: 16881
// Function ID: 16882
// Name: QuestHomeEmptyStateImage
// Dependencies: [19, 21, 16882, 16883, 5930, 6926, 2]
// Exports: QuestHomeEmptyStateImage

// Module 16881 (QuestHomeEmptyStateImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5930 */;
import react_native from "react-native" /* 6926 */;
import _modDef16882 from "module_16882" /* 16882 */;
import _modDef16883 from "module_16883" /* 16883 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef16882 };
obj[1] = obj2;
obj[2] = { uri: _modDef16882 };
({ uri: _modDef16882 });
obj[3] = { uri: _modDef16883 };
let closure_5 = { width: 375, height: 229 };
({ uri: _modDef16883 });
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
