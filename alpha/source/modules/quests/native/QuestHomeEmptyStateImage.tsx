// Module ID: 17010
// Function ID: 17011
// Name: QuestHomeEmptyStateImage
// Dependencies: [19, 21, 17011, 17012, 5904, 6900, 2]
// Exports: QuestHomeEmptyStateImage

// Module 17010 (QuestHomeEmptyStateImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5904 */;
import react_native from "react-native" /* 6900 */;
import _modDef17011 from "module_17011" /* 17011 */;
import _modDef17012 from "module_17012" /* 17012 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef17011 };
obj[1] = obj2;
obj[2] = { uri: _modDef17011 };
({ uri: _modDef17011 });
obj[3] = { uri: _modDef17012 };
let closure_5 = { width: 375, height: 229 };
({ uri: _modDef17012 });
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
