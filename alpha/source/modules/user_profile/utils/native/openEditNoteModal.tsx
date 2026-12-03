// Module ID: 15538
// Function ID: 15539
// Name: openEditNoteModal
// Dependencies: [5719, 15539, 2123, 2]
// Exports: default

// Module 15538 (openEditNoteModal)
import asyncRequire from "asyncRequire" /* 2123 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5719 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/user_profile/utils/native/openEditNoteModal.tsx");

export default function openEditNoteModal(merged) {
  const obj = ModalActionCreatorsDefault;
  obj.pushLazy(asyncRequire(15539, dependencyMap.paths), merged, undefined, { presentation: "modal" });
};
