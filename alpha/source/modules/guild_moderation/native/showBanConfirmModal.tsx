// Module ID: 12782
// Function ID: 12783
// Name: showBanConfirmModal
// Dependencies: [5764, 5903, 12783, 2127, 2]
// Exports: default

// Module 12782 (showBanConfirmModal)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5764 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5903 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_moderation/native/showBanConfirmModal.tsx");

export default function showBanConfirmModal(merged) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ModalActionCreatorsDefault;
  obj2.pushLazy(asyncRequire(12783, dependencyMap.paths), merged);
};
