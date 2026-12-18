// Module ID: 17411
// Function ID: 17412
// Name: QuestHomeEmptyStateImage
// Dependencies: [19, 21, 17412, 17413, 6051, 7052, 2]
// Exports: QuestHomeEmptyStateImage

// Module 17411 (QuestHomeEmptyStateImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6051 */;
import react_native from "react-native" /* 7052 */;
import _modDef17412 from "module_17412" /* 17412 */;
import _modDef17413 from "module_17413" /* 17413 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef17412 };
obj[1] = obj2;
obj[2] = { uri: _modDef17412 };
({ uri: _modDef17412 });
obj[3] = { uri: _modDef17413 };
let closure_5 = { width: 375, height: 229 };
({ uri: _modDef17413 });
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
