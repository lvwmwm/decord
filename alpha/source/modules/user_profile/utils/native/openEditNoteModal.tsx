// Module ID: 16324
// Function ID: 16325
// Name: openEditNoteModal
// Dependencies: [5973, 16325, 2128, 2]
// Exports: default

// Module 16324 (openEditNoteModal)
import asyncRequire from "asyncRequire" /* 2128 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5973 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/user_profile/utils/native/openEditNoteModal.tsx");

export default function openEditNoteModal(merged) {
  const obj = ModalActionCreatorsDefault;
  obj.pushLazy(asyncRequire(16325, dependencyMap.paths), merged, undefined, { presentation: "modal" });
};
