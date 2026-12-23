// Module ID: 10883
// Function ID: 10884
// Name: showChatGDMCustomizeActionSheet
// Dependencies: [5834, 5973, 10884, 2128, 2]
// Exports: default

// Module 10883 (showChatGDMCustomizeActionSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5834 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5973 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/showChatGDMCustomizeActionSheet.tsx");

export default function showChatGDMCustomizeActionSheet(merged) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ModalActionCreatorsDefault;
  obj2.pushLazy(asyncRequire(10884, dependencyMap.paths), merged, "customize-group-dm", { presentation: "modal" });
};
