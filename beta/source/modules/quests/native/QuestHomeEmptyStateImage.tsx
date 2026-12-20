// Module ID: 17166
// Function ID: 17167
// Name: QuestHomeEmptyStateImage
// Dependencies: [19, 21, 17167, 17168, 5958, 6957, 2]
// Exports: QuestHomeEmptyStateImage

// Module 17166 (QuestHomeEmptyStateImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5958 */;
import react_native from "react-native" /* 6957 */;
import _modDef17167 from "module_17167" /* 17167 */;
import _modDef17168 from "module_17168" /* 17168 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef17167 };
obj[1] = obj2;
obj[2] = { uri: _modDef17167 };
({ uri: _modDef17167 });
obj[3] = { uri: _modDef17168 };
let closure_5 = { width: 375, height: 229 };
({ uri: _modDef17168 });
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
