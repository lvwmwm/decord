// Module ID: 10768
// Function ID: 10769
// Name: showChatGDMCustomizeActionSheet
// Dependencies: [5736, 5875, 10769, 2127, 2]
// Exports: default

// Module 10768 (showChatGDMCustomizeActionSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5736 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5875 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/showChatGDMCustomizeActionSheet.tsx");

export default function showChatGDMCustomizeActionSheet(merged) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ModalActionCreatorsDefault;
  obj2.pushLazy(asyncRequire(10769, dependencyMap.paths), merged, "customize-group-dm", { presentation: "modal" });
};
