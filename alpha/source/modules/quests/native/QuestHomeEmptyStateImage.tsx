// Module ID: 17128
// Function ID: 17129
// Name: QuestHomeEmptyStateImage
// Dependencies: [19, 21, 17129, 17130, 5958, 6956, 2]
// Exports: QuestHomeEmptyStateImage

// Module 17128 (QuestHomeEmptyStateImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5958 */;
import react_native from "react-native" /* 6956 */;
import _modDef17129 from "module_17129" /* 17129 */;
import _modDef17130 from "module_17130" /* 17130 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef17129 };
obj[1] = obj2;
obj[2] = { uri: _modDef17129 };
({ uri: _modDef17129 });
obj[3] = { uri: _modDef17130 };
let closure_5 = { width: 375, height: 229 };
({ uri: _modDef17130 });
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
