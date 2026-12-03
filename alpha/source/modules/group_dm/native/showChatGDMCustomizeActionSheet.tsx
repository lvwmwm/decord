// Module ID: 10459
// Function ID: 10460
// Name: showChatGDMCustomizeActionSheet
// Dependencies: [5581, 5719, 10460, 2123, 2]
// Exports: default

// Module 10459 (showChatGDMCustomizeActionSheet)
import asyncRequire from "asyncRequire" /* 2123 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5581 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5719 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/showChatGDMCustomizeActionSheet.tsx");

export default function showChatGDMCustomizeActionSheet(merged) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ModalActionCreatorsDefault;
  obj2.pushLazy(asyncRequire(10460, dependencyMap.paths), merged, "customize-group-dm", { presentation: "modal" });
};
