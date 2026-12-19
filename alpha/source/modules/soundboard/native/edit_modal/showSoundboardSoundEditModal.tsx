// Module ID: 20873
// Function ID: 20874
// Name: showSoundboardSoundEditModal
// Dependencies: [5736, 5875, 20874, 2127, 2]
// Exports: default

// Module 20873 (showSoundboardSoundEditModal)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5736 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5875 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/soundboard/native/edit_modal/showSoundboardSoundEditModal.tsx");

export default function showSoundboardSoundEditModal(merged) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ModalActionCreatorsDefault;
  obj2.pushLazy(asyncRequire(20874, dependencyMap.paths), merged, "SoundboardSoundEditModal");
};
