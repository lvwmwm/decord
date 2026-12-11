// Module ID: 20611
// Function ID: 20612
// Name: showSoundboardSoundEditModal
// Dependencies: [5668, 5806, 20612, 2125, 2]
// Exports: default

// Module 20611 (showSoundboardSoundEditModal)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5668 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5806 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/soundboard/native/edit_modal/showSoundboardSoundEditModal.tsx");

export default function showSoundboardSoundEditModal(merged) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ModalActionCreatorsDefault;
  obj2.pushLazy(asyncRequire(20612, dependencyMap.paths), merged, "SoundboardSoundEditModal");
};
