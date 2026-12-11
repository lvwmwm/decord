// Module ID: 17107
// Function ID: 17108
// Name: QuestHomeEmptyStateImage
// Dependencies: [19, 21, 17108, 17109, 5955, 6951, 2]
// Exports: QuestHomeEmptyStateImage

// Module 17107 (QuestHomeEmptyStateImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5955 */;
import react_native from "react-native" /* 6951 */;
import _modDef17108 from "module_17108" /* 17108 */;
import _modDef17109 from "module_17109" /* 17109 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef17108 };
obj[1] = obj2;
obj[2] = { uri: _modDef17108 };
({ uri: _modDef17108 });
obj[3] = { uri: _modDef17109 };
let closure_5 = { width: 375, height: 229 };
({ uri: _modDef17109 });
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
