// Module ID: 10635
// Function ID: 10636
// Name: showChatGDMCustomizeActionSheet
// Dependencies: [5634, 5772, 10636, 2125, 2]
// Exports: default

// Module 10635 (showChatGDMCustomizeActionSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5634 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5772 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/showChatGDMCustomizeActionSheet.tsx");

export default function showChatGDMCustomizeActionSheet(merged) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ModalActionCreatorsDefault;
  obj2.pushLazy(asyncRequire(10636, dependencyMap.paths), merged, "customize-group-dm", { presentation: "modal" });
};
