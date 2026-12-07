// Module ID: 10612
// Function ID: 10613
// Name: showChatGDMCustomizeActionSheet
// Dependencies: [5617, 5755, 10613, 2124, 2]
// Exports: default

// Module 10612 (showChatGDMCustomizeActionSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5617 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5755 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/showChatGDMCustomizeActionSheet.tsx");

export default function showChatGDMCustomizeActionSheet(merged) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ModalActionCreatorsDefault;
  obj2.pushLazy(asyncRequire(10613, dependencyMap.paths), merged, "customize-group-dm", { presentation: "modal" });
};
