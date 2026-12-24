// Module ID: 10886
// Function ID: 10887
// Name: showChatGDMCustomizeActionSheet
// Dependencies: [5834, 5973, 10887, 2128, 2]
// Exports: default

// Module 10886 (showChatGDMCustomizeActionSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5834 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5973 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/showChatGDMCustomizeActionSheet.tsx");

export default function showChatGDMCustomizeActionSheet(merged) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ModalActionCreatorsDefault;
  obj2.pushLazy(asyncRequire(10887, dependencyMap.paths), merged, "customize-group-dm", { presentation: "modal" });
};
