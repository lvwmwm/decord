// Module ID: 20917
// Function ID: 20918
// Name: showSoundboardSoundEditModal
// Dependencies: [5764, 5903, 20918, 2127, 2]
// Exports: default

// Module 20917 (showSoundboardSoundEditModal)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5764 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5903 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/soundboard/native/edit_modal/showSoundboardSoundEditModal.tsx");

export default function showSoundboardSoundEditModal(merged) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ModalActionCreatorsDefault;
  obj2.pushLazy(asyncRequire(20918, dependencyMap.paths), merged, "SoundboardSoundEditModal");
};
