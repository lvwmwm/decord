// Module ID: 17475
// Function ID: 17476
// Name: QuestHomeEmptyStateImage
// Dependencies: [19, 21, 17476, 17477, 6023, 7024, 2]
// Exports: QuestHomeEmptyStateImage

// Module 17475 (QuestHomeEmptyStateImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6023 */;
import react_native from "react-native" /* 7024 */;
import _modDef17476 from "module_17476" /* 17476 */;
import _modDef17477 from "module_17477" /* 17477 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef17476 };
obj[1] = obj2;
obj[2] = { uri: _modDef17476 };
({ uri: _modDef17476 });
obj[3] = { uri: _modDef17477 };
let closure_5 = { width: 375, height: 229 };
({ uri: _modDef17477 });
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
