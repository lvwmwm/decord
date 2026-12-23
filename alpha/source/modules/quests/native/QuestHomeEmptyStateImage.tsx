// Module ID: 17592
// Function ID: 17593
// Name: QuestHomeEmptyStateImage
// Dependencies: [19, 21, 17593, 17594, 6121, 7122, 2]
// Exports: QuestHomeEmptyStateImage

// Module 17592 (QuestHomeEmptyStateImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6121 */;
import react_native from "react-native" /* 7122 */;
import _modDef17593 from "module_17593" /* 17593 */;
import _modDef17594 from "module_17594" /* 17594 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef17593 };
obj[1] = obj2;
obj[2] = { uri: _modDef17593 };
({ uri: _modDef17593 });
obj[3] = { uri: _modDef17594 };
let closure_5 = { width: 375, height: 229 };
({ uri: _modDef17594 });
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
