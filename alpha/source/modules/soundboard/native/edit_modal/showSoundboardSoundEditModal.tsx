// Module ID: 20439
// Function ID: 20440
// Name: showSoundboardSoundEditModal
// Dependencies: [5616, 5754, 20440, 2124, 2]
// Exports: default

// Module 20439 (showSoundboardSoundEditModal)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5616 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5754 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/soundboard/native/edit_modal/showSoundboardSoundEditModal.tsx");

export default function showSoundboardSoundEditModal(merged) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ModalActionCreatorsDefault;
  obj2.pushLazy(asyncRequire(20440, dependencyMap.paths), merged, "SoundboardSoundEditModal");
};
