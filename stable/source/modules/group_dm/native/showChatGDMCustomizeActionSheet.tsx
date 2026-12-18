// Module ID: 10688
// Function ID: 10689
// Name: showChatGDMCustomizeActionSheet
// Dependencies: [5671, 5809, 10689, 2125, 2]
// Exports: default

// Module 10688 (showChatGDMCustomizeActionSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5809 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/showChatGDMCustomizeActionSheet.tsx");

export default function showChatGDMCustomizeActionSheet(merged) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ModalActionCreatorsDefault;
  obj2.pushLazy(asyncRequire(10689, dependencyMap.paths), merged, "customize-group-dm", { presentation: "modal" });
};
