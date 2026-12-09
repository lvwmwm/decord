// Module ID: 17009
// Function ID: 17010
// Name: QuestHomeEmptyStateImage
// Dependencies: [19, 21, 17010, 17011, 5904, 6900, 2]
// Exports: QuestHomeEmptyStateImage

// Module 17009 (QuestHomeEmptyStateImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5904 */;
import react_native from "react-native" /* 6900 */;
import _modDef17010 from "module_17010" /* 17010 */;
import _modDef17011 from "module_17011" /* 17011 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef17010 };
obj[1] = obj2;
obj[2] = { uri: _modDef17010 };
({ uri: _modDef17010 });
obj[3] = { uri: _modDef17011 };
let closure_5 = { width: 375, height: 229 };
({ uri: _modDef17011 });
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
