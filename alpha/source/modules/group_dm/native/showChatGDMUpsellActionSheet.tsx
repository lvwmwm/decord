// Module ID: 12364
// Function ID: 12365
// Name: showChatGDMUpsellActionSheet
// Dependencies: [5764, 12365, 2127, 2]
// Exports: default

// Module 12364 (showChatGDMUpsellActionSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5764 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/showChatGDMUpsellActionSheet.tsx");

export default function showChatGDMUpsellActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12365, dependencyMap.paths), "ChatGDMUpsellActionSheet", arg0);
};
