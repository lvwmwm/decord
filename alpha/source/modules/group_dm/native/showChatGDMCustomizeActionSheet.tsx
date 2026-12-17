// Module ID: 10777
// Function ID: 10778
// Name: showChatGDMCustomizeActionSheet
// Dependencies: [5755, 5894, 10778, 2127, 2]
// Exports: default

// Module 10777 (showChatGDMCustomizeActionSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5755 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5894 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/showChatGDMCustomizeActionSheet.tsx");

export default function showChatGDMCustomizeActionSheet(merged) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ModalActionCreatorsDefault;
  obj2.pushLazy(asyncRequire(10778, dependencyMap.paths), merged, "customize-group-dm", { presentation: "modal" });
};
