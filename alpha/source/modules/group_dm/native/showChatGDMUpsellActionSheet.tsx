// Module ID: 12321
// Function ID: 12322
// Name: showChatGDMUpsellActionSheet
// Dependencies: [5740, 12322, 2126, 2]
// Exports: default

// Module 12321 (showChatGDMUpsellActionSheet)
import asyncRequire from "asyncRequire" /* 2126 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5740 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/showChatGDMUpsellActionSheet.tsx");

export default function showChatGDMUpsellActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12322, dependencyMap.paths), "ChatGDMUpsellActionSheet", arg0);
};
