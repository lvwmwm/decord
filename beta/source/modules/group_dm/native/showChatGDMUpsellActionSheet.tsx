// Module ID: 12177
// Function ID: 12178
// Name: showChatGDMUpsellActionSheet
// Dependencies: [5315, 12178, 2121, 2]
// Exports: default

// Module 12177 (showChatGDMUpsellActionSheet)
import asyncRequire from "asyncRequire" /* 2121 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5315 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/showChatGDMUpsellActionSheet.tsx");

export default function showChatGDMUpsellActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12178, dependencyMap.paths), "ChatGDMUpsellActionSheet", arg0);
};
