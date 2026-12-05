// Module ID: 10576
// Function ID: 10577
// Name: showChatGDMCustomizeActionSheet
// Dependencies: [5616, 5754, 10577, 2124, 2]
// Exports: default

// Module 10576 (showChatGDMCustomizeActionSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5616 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5754 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/showChatGDMCustomizeActionSheet.tsx");

export default function showChatGDMCustomizeActionSheet(merged) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ModalActionCreatorsDefault;
  obj2.pushLazy(asyncRequire(10577, dependencyMap.paths), merged, "customize-group-dm", { presentation: "modal" });
};
