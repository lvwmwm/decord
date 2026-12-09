// Module ID: 12073
// Function ID: 12074
// Name: showChatGDMUpsellActionSheet
// Dependencies: [5619, 12074, 2124, 2]
// Exports: default

// Module 12073 (showChatGDMUpsellActionSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5619 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/showChatGDMUpsellActionSheet.tsx");

export default function showChatGDMUpsellActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12074, dependencyMap.paths), "ChatGDMUpsellActionSheet", arg0);
};
