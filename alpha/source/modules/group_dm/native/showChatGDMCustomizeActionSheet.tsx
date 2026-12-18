// Module ID: 10795
// Function ID: 10796
// Name: showChatGDMCustomizeActionSheet
// Dependencies: [5764, 5903, 10796, 2127, 2]
// Exports: default

// Module 10795 (showChatGDMCustomizeActionSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5764 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5903 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/showChatGDMCustomizeActionSheet.tsx");

export default function showChatGDMCustomizeActionSheet(merged) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ModalActionCreatorsDefault;
  obj2.pushLazy(asyncRequire(10796, dependencyMap.paths), merged, "customize-group-dm", { presentation: "modal" });
};
