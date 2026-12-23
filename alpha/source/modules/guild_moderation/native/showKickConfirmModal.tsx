// Module ID: 13013
// Function ID: 13014
// Name: showKickConfirmModal
// Dependencies: [5834, 5973, 13014, 2128, 2]
// Exports: default

// Module 13013 (showKickConfirmModal)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5834 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5973 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_moderation/native/showKickConfirmModal.tsx");

export default function showKickConfirmModal(merged) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ModalActionCreatorsDefault;
  obj2.pushLazy(asyncRequire(13014, dependencyMap.paths), merged);
};
