// Module ID: 10525
// Function ID: 10526
// Name: showChatGDMCustomizeActionSheet
// Dependencies: [5645, 5783, 10526, 2124, 2]
// Exports: default

// Module 10525 (showChatGDMCustomizeActionSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5645 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5783 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/showChatGDMCustomizeActionSheet.tsx");

export default function showChatGDMCustomizeActionSheet(merged) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ModalActionCreatorsDefault;
  obj2.pushLazy(asyncRequire(10526, dependencyMap.paths), merged, "customize-group-dm", { presentation: "modal" });
};
