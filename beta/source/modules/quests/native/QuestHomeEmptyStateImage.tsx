// Module ID: 17011
// Function ID: 17012
// Name: QuestHomeEmptyStateImage
// Dependencies: [19, 21, 17012, 17013, 5906, 6902, 2]
// Exports: QuestHomeEmptyStateImage

// Module 17011 (QuestHomeEmptyStateImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5906 */;
import react_native from "react-native" /* 6902 */;
import _modDef17012 from "module_17012" /* 17012 */;
import _modDef17013 from "module_17013" /* 17013 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef17012 };
obj[1] = obj2;
obj[2] = { uri: _modDef17012 };
({ uri: _modDef17012 });
obj[3] = { uri: _modDef17013 };
let closure_5 = { width: 375, height: 229 };
({ uri: _modDef17013 });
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
