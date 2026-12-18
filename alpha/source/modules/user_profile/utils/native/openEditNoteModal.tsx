// Module ID: 16122
// Function ID: 16123
// Name: openEditNoteModal
// Dependencies: [5903, 16123, 2127, 2]
// Exports: default

// Module 16122 (openEditNoteModal)
import asyncRequire from "asyncRequire" /* 2127 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5903 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/user_profile/utils/native/openEditNoteModal.tsx");

export default function openEditNoteModal(merged) {
  const obj = ModalActionCreatorsDefault;
  obj.pushLazy(asyncRequire(16123, dependencyMap.paths), merged, undefined, { presentation: "modal" });
};
