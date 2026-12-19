// Module ID: 12491
// Function ID: 12492
// Name: showChatGDMUpsellActionSheet
// Dependencies: [5736, 12492, 2127, 2]
// Exports: default

// Module 12491 (showChatGDMUpsellActionSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5736 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/showChatGDMUpsellActionSheet.tsx");

export default function showChatGDMUpsellActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12492, dependencyMap.paths), "ChatGDMUpsellActionSheet", arg0);
};
