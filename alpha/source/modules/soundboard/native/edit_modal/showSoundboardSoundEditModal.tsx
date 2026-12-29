// Module ID: 21048
// Function ID: 21049
// Name: showSoundboardSoundEditModal
// Dependencies: [5835, 5974, 21049, 2128, 2]
// Exports: default

// Module 21048 (showSoundboardSoundEditModal)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5974 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/soundboard/native/edit_modal/showSoundboardSoundEditModal.tsx");

export default function showSoundboardSoundEditModal(merged) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ModalActionCreatorsDefault;
  obj2.pushLazy(asyncRequire(21049, dependencyMap.paths), merged, "SoundboardSoundEditModal");
};
