// Module ID: 17661
// Function ID: 17662
// Name: QuestHomeEmptyStateImage
// Dependencies: [19, 21, 17662, 17663, 6122, 7123, 2]
// Exports: QuestHomeEmptyStateImage

// Module 17661 (QuestHomeEmptyStateImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6122 */;
import react_native from "react-native" /* 7123 */;
import _modDef17662 from "module_17662" /* 17662 */;
import _modDef17663 from "module_17663" /* 17663 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef17662 };
obj[1] = obj2;
obj[2] = { uri: _modDef17662 };
({ uri: _modDef17662 });
obj[3] = { uri: _modDef17663 };
let closure_5 = { width: 375, height: 229 };
({ uri: _modDef17663 });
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
