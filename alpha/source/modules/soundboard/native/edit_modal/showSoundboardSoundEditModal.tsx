// Module ID: 20491
// Function ID: 20492
// Name: showSoundboardSoundEditModal
// Dependencies: [5617, 5755, 20492, 2124, 2]
// Exports: default

// Module 20491 (showSoundboardSoundEditModal)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5617 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5755 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/soundboard/native/edit_modal/showSoundboardSoundEditModal.tsx");

export default function showSoundboardSoundEditModal(merged) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ModalActionCreatorsDefault;
  obj2.pushLazy(asyncRequire(20492, dependencyMap.paths), merged, "SoundboardSoundEditModal");
};
