// Module ID: 12034
// Function ID: 12035
// Name: showChatGDMUpsellActionSheet
// Dependencies: [5616, 12035, 2124, 2]
// Exports: default

// Module 12034 (showChatGDMUpsellActionSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5616 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/showChatGDMUpsellActionSheet.tsx");

export default function showChatGDMUpsellActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12035, dependencyMap.paths), "ChatGDMUpsellActionSheet", arg0);
};
