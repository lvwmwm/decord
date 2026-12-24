// Module ID: 12658
// Function ID: 12659
// Name: showChatGDMUpsellActionSheet
// Dependencies: [5834, 12659, 2128, 2]
// Exports: default

// Module 12658 (showChatGDMUpsellActionSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5834 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/showChatGDMUpsellActionSheet.tsx");

export default function showChatGDMUpsellActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12659, dependencyMap.paths), "ChatGDMUpsellActionSheet", arg0);
};
