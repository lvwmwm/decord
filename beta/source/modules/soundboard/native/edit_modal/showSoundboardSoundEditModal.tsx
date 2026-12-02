// Module ID: 20105
// Function ID: 20106
// Name: showSoundboardSoundEditModal
// Dependencies: [5315, 6188, 20106, 2121, 2]
// Exports: default

// Module 20105 (showSoundboardSoundEditModal)
import asyncRequire from "asyncRequire" /* 2121 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5315 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 6188 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/soundboard/native/edit_modal/showSoundboardSoundEditModal.tsx");

export default function showSoundboardSoundEditModal(merged) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ModalActionCreatorsDefault;
  obj2.pushLazy(asyncRequire(20106, dependencyMap.paths), merged, "SoundboardSoundEditModal");
};
