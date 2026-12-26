// Module ID: 21020
// Function ID: 21021
// Name: showSoundboardSoundEditModal
// Dependencies: [5834, 5973, 21021, 2128, 2]
// Exports: default

// Module 21020 (showSoundboardSoundEditModal)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5834 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5973 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/soundboard/native/edit_modal/showSoundboardSoundEditModal.tsx");

export default function showSoundboardSoundEditModal(merged) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ModalActionCreatorsDefault;
  obj2.pushLazy(asyncRequire(21021, dependencyMap.paths), merged, "SoundboardSoundEditModal");
};
