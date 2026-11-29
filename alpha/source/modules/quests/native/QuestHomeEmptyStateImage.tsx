// Module ID: 16589
// Function ID: 16590
// Name: QuestHomeEmptyStateImage
// Dependencies: [19, 21, 16590, 16591, 5730, 7261, 2]
// Exports: QuestHomeEmptyStateImage

// Module 16589 (QuestHomeEmptyStateImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5730 */;
import react_native from "react-native" /* 7261 */;
import _modDef16590 from "module_16590" /* 16590 */;
import _modDef16591 from "module_16591" /* 16591 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef16590 };
obj[1] = obj2;
obj[2] = { uri: _modDef16590 };
({ uri: _modDef16590 });
obj[3] = { uri: _modDef16591 };
let closure_5 = { width: 375, height: 229 };
({ uri: _modDef16591 });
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
