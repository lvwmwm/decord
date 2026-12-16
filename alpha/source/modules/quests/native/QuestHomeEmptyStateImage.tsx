// Module ID: 17257
// Function ID: 17258
// Name: QuestHomeEmptyStateImage
// Dependencies: [19, 21, 17258, 17259, 6027, 7027, 2]
// Exports: QuestHomeEmptyStateImage

// Module 17257 (QuestHomeEmptyStateImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6027 */;
import react_native from "react-native" /* 7027 */;
import _modDef17258 from "module_17258" /* 17258 */;
import _modDef17259 from "module_17259" /* 17259 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef17258 };
obj[1] = obj2;
obj[2] = { uri: _modDef17258 };
({ uri: _modDef17258 });
obj[3] = { uri: _modDef17259 };
let closure_5 = { width: 375, height: 229 };
({ uri: _modDef17259 });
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
