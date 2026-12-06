// Module ID: 20441
// Function ID: 20442
// Name: showSoundboardSoundEditModal
// Dependencies: [5616, 5754, 20442, 2124, 2]
// Exports: default

// Module 20441 (showSoundboardSoundEditModal)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5616 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5754 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/soundboard/native/edit_modal/showSoundboardSoundEditModal.tsx");

export default function showSoundboardSoundEditModal(merged) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ModalActionCreatorsDefault;
  obj2.pushLazy(asyncRequire(20442, dependencyMap.paths), merged, "SoundboardSoundEditModal");
};
