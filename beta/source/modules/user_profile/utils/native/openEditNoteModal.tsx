// Module ID: 15734
// Function ID: 15735
// Name: openEditNoteModal
// Dependencies: [5755, 15735, 2124, 2]
// Exports: default

// Module 15734 (openEditNoteModal)
import asyncRequire from "asyncRequire" /* 2124 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5755 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/user_profile/utils/native/openEditNoteModal.tsx");

export default function openEditNoteModal(merged) {
  const obj = ModalActionCreatorsDefault;
  obj.pushLazy(asyncRequire(15735, dependencyMap.paths), merged, undefined, { presentation: "modal" });
};
