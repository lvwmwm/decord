// Module ID: 20049
// Function ID: 20050
// Name: showSoundboardSoundEditModal
// Dependencies: [5258, 6131, 20050, 2121, 2]
// Exports: default

// Module 20049 (showSoundboardSoundEditModal)
import asyncRequire from "asyncRequire" /* 2121 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5258 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 6131 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/soundboard/native/edit_modal/showSoundboardSoundEditModal.tsx");

export default function showSoundboardSoundEditModal(merged) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ModalActionCreatorsDefault;
  obj2.pushLazy(asyncRequire(20050, dependencyMap.paths), merged, "SoundboardSoundEditModal");
};
