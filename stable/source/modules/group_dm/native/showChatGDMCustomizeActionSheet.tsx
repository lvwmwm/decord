// Module ID: 10614
// Function ID: 10615
// Name: showChatGDMCustomizeActionSheet
// Dependencies: [5619, 5757, 10615, 2124, 2]
// Exports: default

// Module 10614 (showChatGDMCustomizeActionSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5619 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5757 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/showChatGDMCustomizeActionSheet.tsx");

export default function showChatGDMCustomizeActionSheet(merged) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ModalActionCreatorsDefault;
  obj2.pushLazy(asyncRequire(10615, dependencyMap.paths), merged, "customize-group-dm", { presentation: "modal" });
};
