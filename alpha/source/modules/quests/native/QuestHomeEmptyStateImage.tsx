// Module ID: 17062
// Function ID: 17063
// Name: QuestHomeEmptyStateImage
// Dependencies: [19, 21, 17063, 17064, 5921, 6917, 2]
// Exports: QuestHomeEmptyStateImage

// Module 17062 (QuestHomeEmptyStateImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5921 */;
import react_native from "react-native" /* 6917 */;
import _modDef17063 from "module_17063" /* 17063 */;
import _modDef17064 from "module_17064" /* 17064 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef17063 };
obj[1] = obj2;
obj[2] = { uri: _modDef17063 };
({ uri: _modDef17063 });
obj[3] = { uri: _modDef17064 };
let closure_5 = { width: 375, height: 229 };
({ uri: _modDef17064 });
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
