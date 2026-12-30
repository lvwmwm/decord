// Module ID: 12754
// Function ID: 12755
// Name: showChatGDMUpsellActionSheet
// Dependencies: [5835, 12755, 2128, 2]
// Exports: default

// Module 12754 (showChatGDMUpsellActionSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/showChatGDMUpsellActionSheet.tsx");

export default function showChatGDMUpsellActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12755, dependencyMap.paths), "ChatGDMUpsellActionSheet", arg0);
};
