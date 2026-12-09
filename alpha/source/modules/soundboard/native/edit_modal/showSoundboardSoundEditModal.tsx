// Module ID: 20563
// Function ID: 20564
// Name: showSoundboardSoundEditModal
// Dependencies: [5634, 5772, 20564, 2125, 2]
// Exports: default

// Module 20563 (showSoundboardSoundEditModal)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5634 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5772 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/soundboard/native/edit_modal/showSoundboardSoundEditModal.tsx");

export default function showSoundboardSoundEditModal(merged) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ModalActionCreatorsDefault;
  obj2.pushLazy(asyncRequire(20564, dependencyMap.paths), merged, "SoundboardSoundEditModal");
};
