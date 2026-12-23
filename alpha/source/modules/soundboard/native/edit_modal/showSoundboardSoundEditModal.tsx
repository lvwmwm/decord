// Module ID: 21001
// Function ID: 21002
// Name: showSoundboardSoundEditModal
// Dependencies: [5832, 5971, 21002, 2128, 2]
// Exports: default

// Module 21001 (showSoundboardSoundEditModal)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5832 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5971 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/soundboard/native/edit_modal/showSoundboardSoundEditModal.tsx");

export default function showSoundboardSoundEditModal(merged) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ModalActionCreatorsDefault;
  obj2.pushLazy(asyncRequire(21002, dependencyMap.paths), merged, "SoundboardSoundEditModal");
};
