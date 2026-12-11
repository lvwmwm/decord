// Module ID: 20642
// Function ID: 20643
// Name: showSoundboardSoundEditModal
// Dependencies: [5671, 5809, 20643, 2125, 2]
// Exports: default

// Module 20642 (showSoundboardSoundEditModal)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5809 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/soundboard/native/edit_modal/showSoundboardSoundEditModal.tsx");

export default function showSoundboardSoundEditModal(merged) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ModalActionCreatorsDefault;
  obj2.pushLazy(asyncRequire(20643, dependencyMap.paths), merged, "SoundboardSoundEditModal");
};
