// Module ID: 17024
// Function ID: 17025
// Name: QuestHomeEmptyStateImage
// Dependencies: [19, 21, 17025, 17026, 5907, 6903, 2]
// Exports: QuestHomeEmptyStateImage

// Module 17024 (QuestHomeEmptyStateImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5907 */;
import react_native from "react-native" /* 6903 */;
import _modDef17025 from "module_17025" /* 17025 */;
import _modDef17026 from "module_17026" /* 17026 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef17025 };
obj[1] = obj2;
obj[2] = { uri: _modDef17025 };
({ uri: _modDef17025 });
obj[3] = { uri: _modDef17026 };
let closure_5 = { width: 375, height: 229 };
({ uri: _modDef17026 });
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
