// Module ID: 12323
// Function ID: 12324
// Name: showChatGDMUpsellActionSheet
// Dependencies: [5740, 12324, 2126, 2]
// Exports: default

// Module 12323 (showChatGDMUpsellActionSheet)
import asyncRequire from "asyncRequire" /* 2126 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5740 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/showChatGDMUpsellActionSheet.tsx");

export default function showChatGDMUpsellActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12324, dependencyMap.paths), "ChatGDMUpsellActionSheet", arg0);
};
