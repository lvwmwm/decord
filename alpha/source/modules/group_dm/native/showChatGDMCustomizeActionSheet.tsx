// Module ID: 10881
// Function ID: 10882
// Name: showChatGDMCustomizeActionSheet
// Dependencies: [5832, 5971, 10882, 2128, 2]
// Exports: default

// Module 10881 (showChatGDMCustomizeActionSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5832 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5971 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/showChatGDMCustomizeActionSheet.tsx");

export default function showChatGDMCustomizeActionSheet(merged) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ModalActionCreatorsDefault;
  obj2.pushLazy(asyncRequire(10882, dependencyMap.paths), merged, "customize-group-dm", { presentation: "modal" });
};
