// Module ID: 12493
// Function ID: 12494
// Name: showChatGDMUpsellActionSheet
// Dependencies: [5736, 12494, 2127, 2]
// Exports: default

// Module 12493 (showChatGDMUpsellActionSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5736 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/showChatGDMUpsellActionSheet.tsx");

export default function showChatGDMUpsellActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12494, dependencyMap.paths), "ChatGDMUpsellActionSheet", arg0);
};
