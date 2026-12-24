// Module ID: 12650
// Function ID: 12651
// Name: showChatGDMUpsellActionSheet
// Dependencies: [5832, 12651, 2128, 2]
// Exports: default

// Module 12650 (showChatGDMUpsellActionSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5832 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/showChatGDMUpsellActionSheet.tsx");

export default function showChatGDMUpsellActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12651, dependencyMap.paths), "ChatGDMUpsellActionSheet", arg0);
};
