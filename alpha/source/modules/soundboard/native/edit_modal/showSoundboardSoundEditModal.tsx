// Module ID: 20837
// Function ID: 20838
// Name: showSoundboardSoundEditModal
// Dependencies: [5740, 5878, 20838, 2126, 2]
// Exports: default

// Module 20837 (showSoundboardSoundEditModal)
import asyncRequire from "asyncRequire" /* 2126 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5740 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5878 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/soundboard/native/edit_modal/showSoundboardSoundEditModal.tsx");

export default function showSoundboardSoundEditModal(merged) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ModalActionCreatorsDefault;
  obj2.pushLazy(asyncRequire(20838, dependencyMap.paths), merged, "SoundboardSoundEditModal");
};
