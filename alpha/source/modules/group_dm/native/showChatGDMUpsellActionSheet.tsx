// Module ID: 12334
// Function ID: 12335
// Name: showChatGDMUpsellActionSheet
// Dependencies: [5755, 12335, 2127, 2]
// Exports: default

// Module 12334 (showChatGDMUpsellActionSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5755 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/showChatGDMUpsellActionSheet.tsx");

export default function showChatGDMUpsellActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12335, dependencyMap.paths), "ChatGDMUpsellActionSheet", arg0);
};
