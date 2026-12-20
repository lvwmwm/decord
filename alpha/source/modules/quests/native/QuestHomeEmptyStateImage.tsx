// Module ID: 17470
// Function ID: 17471
// Name: QuestHomeEmptyStateImage
// Dependencies: [19, 21, 17471, 17472, 6023, 7024, 2]
// Exports: QuestHomeEmptyStateImage

// Module 17470 (QuestHomeEmptyStateImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6023 */;
import react_native from "react-native" /* 7024 */;
import _modDef17471 from "module_17471" /* 17471 */;
import _modDef17472 from "module_17472" /* 17472 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef17471 };
obj[1] = obj2;
obj[2] = { uri: _modDef17471 };
({ uri: _modDef17471 });
obj[3] = { uri: _modDef17472 };
let closure_5 = { width: 375, height: 229 };
({ uri: _modDef17472 });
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
