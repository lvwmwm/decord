// Module ID: 15735
// Function ID: 15736
// Name: openEditNoteModal
// Dependencies: [5755, 15736, 2124, 2]
// Exports: default

// Module 15735 (openEditNoteModal)
import asyncRequire from "asyncRequire" /* 2124 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5755 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/user_profile/utils/native/openEditNoteModal.tsx");

export default function openEditNoteModal(merged) {
  const obj = ModalActionCreatorsDefault;
  obj.pushLazy(asyncRequire(15736, dependencyMap.paths), merged, undefined, { presentation: "modal" });
};
