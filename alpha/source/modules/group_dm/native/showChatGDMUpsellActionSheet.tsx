// Module ID: 11982
// Function ID: 11983
// Name: showChatGDMUpsellActionSheet
// Dependencies: [5645, 11983, 2124, 2]
// Exports: default

// Module 11982 (showChatGDMUpsellActionSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5645 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/showChatGDMUpsellActionSheet.tsx");

export default function showChatGDMUpsellActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(11983, dependencyMap.paths), "ChatGDMUpsellActionSheet", arg0);
};
