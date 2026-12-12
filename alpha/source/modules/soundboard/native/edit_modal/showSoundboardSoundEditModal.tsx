// Module ID: 20687
// Function ID: 20688
// Name: showSoundboardSoundEditModal
// Dependencies: [5671, 5809, 20688, 2125, 2]
// Exports: default

// Module 20687 (showSoundboardSoundEditModal)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5809 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/soundboard/native/edit_modal/showSoundboardSoundEditModal.tsx");

export default function showSoundboardSoundEditModal(merged) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ModalActionCreatorsDefault;
  obj2.pushLazy(asyncRequire(20688, dependencyMap.paths), merged, "SoundboardSoundEditModal");
};
