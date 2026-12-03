// Module ID: 20598
// Function ID: 20599
// Name: showSoundboardSoundEditModal
// Dependencies: [5581, 5719, 20599, 2123, 2]
// Exports: default

// Module 20598 (showSoundboardSoundEditModal)
import asyncRequire from "asyncRequire" /* 2123 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5581 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5719 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/soundboard/native/edit_modal/showSoundboardSoundEditModal.tsx");

export default function showSoundboardSoundEditModal(merged) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ModalActionCreatorsDefault;
  obj2.pushLazy(asyncRequire(20599, dependencyMap.paths), merged, "SoundboardSoundEditModal");
};
