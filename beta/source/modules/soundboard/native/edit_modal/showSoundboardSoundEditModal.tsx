// Module ID: 20489
// Function ID: 20490
// Name: showSoundboardSoundEditModal
// Dependencies: [5619, 5757, 20490, 2124, 2]
// Exports: default

// Module 20489 (showSoundboardSoundEditModal)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5619 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5757 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/soundboard/native/edit_modal/showSoundboardSoundEditModal.tsx");

export default function showSoundboardSoundEditModal(merged) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ModalActionCreatorsDefault;
  obj2.pushLazy(asyncRequire(20490, dependencyMap.paths), merged, "SoundboardSoundEditModal");
};
