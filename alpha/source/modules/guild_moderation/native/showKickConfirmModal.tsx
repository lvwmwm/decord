// Module ID: 12472
// Function ID: 12473
// Name: showKickConfirmModal
// Dependencies: [5634, 5772, 12473, 2125, 2]
// Exports: default

// Module 12472 (showKickConfirmModal)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5634 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5772 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_moderation/native/showKickConfirmModal.tsx");

export default function showKickConfirmModal(merged) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ModalActionCreatorsDefault;
  obj2.pushLazy(asyncRequire(12473, dependencyMap.paths), merged);
};
