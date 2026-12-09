// Module ID: 12116
// Function ID: 12117
// Name: showChatGDMUpsellActionSheet
// Dependencies: [5634, 12117, 2125, 2]
// Exports: default

// Module 12116 (showChatGDMUpsellActionSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5634 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/showChatGDMUpsellActionSheet.tsx");

export default function showChatGDMUpsellActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12117, dependencyMap.paths), "ChatGDMUpsellActionSheet", arg0);
};
