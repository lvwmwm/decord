// Module ID: 12081
// Function ID: 12082
// Name: showChatGDMUpsellActionSheet
// Dependencies: [5620, 12082, 2124, 2]
// Exports: default

// Module 12081 (showChatGDMUpsellActionSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5620 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/showChatGDMUpsellActionSheet.tsx");

export default function showChatGDMUpsellActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12082, dependencyMap.paths), "ChatGDMUpsellActionSheet", arg0);
};
