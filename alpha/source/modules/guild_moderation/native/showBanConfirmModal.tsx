// Module ID: 12440
// Function ID: 12441
// Name: showBanConfirmModal
// Dependencies: [5620, 5758, 12441, 2124, 2]
// Exports: default

// Module 12440 (showBanConfirmModal)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5620 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5758 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_moderation/native/showBanConfirmModal.tsx");

export default function showBanConfirmModal(merged) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ModalActionCreatorsDefault;
  obj2.pushLazy(asyncRequire(12441, dependencyMap.paths), merged);
};
