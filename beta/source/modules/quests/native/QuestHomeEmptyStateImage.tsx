// Module ID: 16590
// Function ID: 16591
// Name: QuestHomeEmptyStateImage
// Dependencies: [19, 21, 16591, 16592, 5731, 7262, 2]
// Exports: QuestHomeEmptyStateImage

// Module 16590 (QuestHomeEmptyStateImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5731 */;
import react_native from "react-native" /* 7262 */;
import _modDef16591 from "module_16591" /* 16591 */;
import _modDef16592 from "module_16592" /* 16592 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef16591 };
obj[1] = obj2;
obj[2] = { uri: _modDef16591 };
({ uri: _modDef16591 });
obj[3] = { uri: _modDef16592 };
let closure_5 = { width: 375, height: 229 };
({ uri: _modDef16592 });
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
