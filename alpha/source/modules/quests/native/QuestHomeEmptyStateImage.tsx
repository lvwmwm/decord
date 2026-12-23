// Module ID: 17590
// Function ID: 17591
// Name: QuestHomeEmptyStateImage
// Dependencies: [19, 21, 17591, 17592, 6119, 7120, 2]
// Exports: QuestHomeEmptyStateImage

// Module 17590 (QuestHomeEmptyStateImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6119 */;
import react_native from "react-native" /* 7120 */;
import _modDef17591 from "module_17591" /* 17591 */;
import _modDef17592 from "module_17592" /* 17592 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef17591 };
obj[1] = obj2;
obj[2] = { uri: _modDef17591 };
({ uri: _modDef17591 });
obj[3] = { uri: _modDef17592 };
let closure_5 = { width: 375, height: 229 };
({ uri: _modDef17592 });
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
