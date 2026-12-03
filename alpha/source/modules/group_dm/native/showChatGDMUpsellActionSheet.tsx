// Module ID: 11914
// Function ID: 11915
// Name: showChatGDMUpsellActionSheet
// Dependencies: [5581, 11915, 2123, 2]
// Exports: default

// Module 11914 (showChatGDMUpsellActionSheet)
import asyncRequire from "asyncRequire" /* 2123 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5581 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/showChatGDMUpsellActionSheet.tsx");

export default function showChatGDMUpsellActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(11915, dependencyMap.paths), "ChatGDMUpsellActionSheet", arg0);
};
