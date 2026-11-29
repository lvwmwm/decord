// Module ID: 12120
// Function ID: 12121
// Name: showChatGDMUpsellActionSheet
// Dependencies: [5257, 12121, 2120, 2]
// Exports: default

// Module 12120 (showChatGDMUpsellActionSheet)
import asyncRequire from "asyncRequire" /* 2120 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5257 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/showChatGDMUpsellActionSheet.tsx");

export default function showChatGDMUpsellActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12121, dependencyMap.paths), "ChatGDMUpsellActionSheet", arg0);
};
