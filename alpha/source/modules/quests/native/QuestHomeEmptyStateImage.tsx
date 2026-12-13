// Module ID: 17160
// Function ID: 17161
// Name: QuestHomeEmptyStateImage
// Dependencies: [19, 21, 17161, 17162, 5958, 6957, 2]
// Exports: QuestHomeEmptyStateImage

// Module 17160 (QuestHomeEmptyStateImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5958 */;
import react_native from "react-native" /* 6957 */;
import _modDef17161 from "module_17161" /* 17161 */;
import _modDef17162 from "module_17162" /* 17162 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef17161 };
obj[1] = obj2;
obj[2] = { uri: _modDef17161 };
({ uri: _modDef17161 });
obj[3] = { uri: _modDef17162 };
let closure_5 = { width: 375, height: 229 };
({ uri: _modDef17162 });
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
