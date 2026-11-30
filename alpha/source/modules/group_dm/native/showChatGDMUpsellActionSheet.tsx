// Module ID: 12120
// Function ID: 12121
// Name: showChatGDMUpsellActionSheet
// Dependencies: [5258, 12121, 2121, 2]
// Exports: default

// Module 12120 (showChatGDMUpsellActionSheet)
import asyncRequire from "asyncRequire" /* 2121 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5258 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/showChatGDMUpsellActionSheet.tsx");

export default function showChatGDMUpsellActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12121, dependencyMap.paths), "ChatGDMUpsellActionSheet", arg0);
};
