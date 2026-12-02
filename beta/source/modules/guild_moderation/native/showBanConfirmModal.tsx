// Module ID: 12583
// Function ID: 12584
// Name: showBanConfirmModal
// Dependencies: [5315, 6188, 12584, 2121, 2]
// Exports: default

// Module 12583 (showBanConfirmModal)
import asyncRequire from "asyncRequire" /* 2121 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5315 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 6188 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_moderation/native/showBanConfirmModal.tsx");

export default function showBanConfirmModal(merged) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ModalActionCreatorsDefault;
  obj2.pushLazy(asyncRequire(12584, dependencyMap.paths), merged);
};
