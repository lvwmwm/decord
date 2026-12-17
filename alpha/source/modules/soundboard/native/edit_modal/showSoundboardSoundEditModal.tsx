// Module ID: 20871
// Function ID: 20872
// Name: showSoundboardSoundEditModal
// Dependencies: [5755, 5894, 20872, 2127, 2]
// Exports: default

// Module 20871 (showSoundboardSoundEditModal)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5755 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5894 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/soundboard/native/edit_modal/showSoundboardSoundEditModal.tsx");

export default function showSoundboardSoundEditModal(merged) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ModalActionCreatorsDefault;
  obj2.pushLazy(asyncRequire(20872, dependencyMap.paths), merged, "SoundboardSoundEditModal");
};
