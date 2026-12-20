// Module ID: 12193
// Function ID: 12194
// Name: showChatGDMUpsellActionSheet
// Dependencies: [5671, 12194, 2125, 2]
// Exports: default

// Module 12193 (showChatGDMUpsellActionSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/showChatGDMUpsellActionSheet.tsx");

export default function showChatGDMUpsellActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12194, dependencyMap.paths), "ChatGDMUpsellActionSheet", arg0);
};
