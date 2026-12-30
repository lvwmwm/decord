// Module ID: 17720
// Function ID: 17721
// Name: QuestHomeEmptyStateImage
// Dependencies: [19, 21, 17721, 17722, 6122, 7123, 2]
// Exports: QuestHomeEmptyStateImage

// Module 17720 (QuestHomeEmptyStateImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6122 */;
import react_native from "react-native" /* 7123 */;
import _modDef17721 from "module_17721" /* 17721 */;
import _modDef17722 from "module_17722" /* 17722 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef17721 };
obj[1] = obj2;
obj[2] = { uri: _modDef17721 };
({ uri: _modDef17721 });
obj[3] = { uri: _modDef17722 };
let closure_5 = { width: 375, height: 229 };
({ uri: _modDef17722 });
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
