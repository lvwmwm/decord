// Module ID: 10767
// Function ID: 10768
// Name: showChatGDMCustomizeActionSheet
// Dependencies: [5740, 5878, 10768, 2126, 2]
// Exports: default

// Module 10767 (showChatGDMCustomizeActionSheet)
import asyncRequire from "asyncRequire" /* 2126 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5740 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5878 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/showChatGDMCustomizeActionSheet.tsx");

export default function showChatGDMCustomizeActionSheet(merged) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ModalActionCreatorsDefault;
  obj2.pushLazy(asyncRequire(10768, dependencyMap.paths), merged, "customize-group-dm", { presentation: "modal" });
};
