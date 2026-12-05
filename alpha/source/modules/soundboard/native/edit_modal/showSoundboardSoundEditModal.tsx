// Module ID: 20677
// Function ID: 20678
// Name: showSoundboardSoundEditModal
// Dependencies: [5645, 5783, 20678, 2124, 2]
// Exports: default

// Module 20677 (showSoundboardSoundEditModal)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5645 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5783 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/soundboard/native/edit_modal/showSoundboardSoundEditModal.tsx");

export default function showSoundboardSoundEditModal(merged) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ModalActionCreatorsDefault;
  obj2.pushLazy(asyncRequire(20678, dependencyMap.paths), merged, "SoundboardSoundEditModal");
};
