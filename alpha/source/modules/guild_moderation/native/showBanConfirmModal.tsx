// Module ID: 12752
// Function ID: 12753
// Name: showBanConfirmModal
// Dependencies: [5755, 5894, 12753, 2127, 2]
// Exports: default

// Module 12752 (showBanConfirmModal)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5755 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5894 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_moderation/native/showBanConfirmModal.tsx");

export default function showBanConfirmModal(merged) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ModalActionCreatorsDefault;
  obj2.pushLazy(asyncRequire(12753, dependencyMap.paths), merged);
};
