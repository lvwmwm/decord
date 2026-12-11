// Module ID: 12159
// Function ID: 12160
// Name: showChatGDMUpsellActionSheet
// Dependencies: [5668, 12160, 2125, 2]
// Exports: default

// Module 12159 (showChatGDMUpsellActionSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5668 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/showChatGDMUpsellActionSheet.tsx");

export default function showChatGDMUpsellActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12160, dependencyMap.paths), "ChatGDMUpsellActionSheet", arg0);
};
