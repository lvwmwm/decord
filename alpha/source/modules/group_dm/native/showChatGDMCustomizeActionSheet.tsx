// Module ID: 10887
// Function ID: 10888
// Name: showChatGDMCustomizeActionSheet
// Dependencies: [5835, 5974, 10888, 2128, 2]
// Exports: default

// Module 10887 (showChatGDMCustomizeActionSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5974 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/showChatGDMCustomizeActionSheet.tsx");

export default function showChatGDMCustomizeActionSheet(merged) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ModalActionCreatorsDefault;
  obj2.pushLazy(asyncRequire(10888, dependencyMap.paths), merged, "customize-group-dm", { presentation: "modal" });
};
