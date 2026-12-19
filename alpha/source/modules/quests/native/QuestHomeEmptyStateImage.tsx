// Module ID: 17467
// Function ID: 17468
// Name: QuestHomeEmptyStateImage
// Dependencies: [19, 21, 17468, 17469, 6023, 7024, 2]
// Exports: QuestHomeEmptyStateImage

// Module 17467 (QuestHomeEmptyStateImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6023 */;
import react_native from "react-native" /* 7024 */;
import _modDef17468 from "module_17468" /* 17468 */;
import _modDef17469 from "module_17469" /* 17469 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef17468 };
obj[1] = obj2;
obj[2] = { uri: _modDef17468 };
({ uri: _modDef17468 });
obj[3] = { uri: _modDef17469 };
let closure_5 = { width: 375, height: 229 };
({ uri: _modDef17469 });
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
