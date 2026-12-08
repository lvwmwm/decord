// Module ID: 10622
// Function ID: 10623
// Name: showChatGDMCustomizeActionSheet
// Dependencies: [5620, 5758, 10623, 2124, 2]
// Exports: default

// Module 10622 (showChatGDMCustomizeActionSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5620 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5758 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/showChatGDMCustomizeActionSheet.tsx");

export default function showChatGDMCustomizeActionSheet(merged) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ModalActionCreatorsDefault;
  obj2.pushLazy(asyncRequire(10623, dependencyMap.paths), merged, "customize-group-dm", { presentation: "modal" });
};
