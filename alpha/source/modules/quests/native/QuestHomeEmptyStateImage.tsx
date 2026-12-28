// Module ID: 17613
// Function ID: 17614
// Name: QuestHomeEmptyStateImage
// Dependencies: [19, 21, 17614, 17615, 6121, 7122, 2]
// Exports: QuestHomeEmptyStateImage

// Module 17613 (QuestHomeEmptyStateImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6121 */;
import react_native from "react-native" /* 7122 */;
import _modDef17614 from "module_17614" /* 17614 */;
import _modDef17615 from "module_17615" /* 17615 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef17614 };
obj[1] = obj2;
obj[2] = { uri: _modDef17614 };
({ uri: _modDef17614 });
obj[3] = { uri: _modDef17615 };
let closure_5 = { width: 375, height: 229 };
({ uri: _modDef17615 });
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
