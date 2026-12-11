// Module ID: 10671
// Function ID: 10672
// Name: showChatGDMCustomizeActionSheet
// Dependencies: [5668, 5806, 10672, 2125, 2]
// Exports: default

// Module 10671 (showChatGDMCustomizeActionSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5668 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5806 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/showChatGDMCustomizeActionSheet.tsx");

export default function showChatGDMCustomizeActionSheet(merged) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ModalActionCreatorsDefault;
  obj2.pushLazy(asyncRequire(10672, dependencyMap.paths), merged, "customize-group-dm", { presentation: "modal" });
};
