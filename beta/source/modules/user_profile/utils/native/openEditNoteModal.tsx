// Module ID: 16311
// Function ID: 16312
// Name: openEditNoteModal
// Dependencies: [5971, 16312, 2128, 2]
// Exports: default

// Module 16311 (openEditNoteModal)
import asyncRequire from "asyncRequire" /* 2128 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5971 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/user_profile/utils/native/openEditNoteModal.tsx");

export default function openEditNoteModal(merged) {
  const obj = ModalActionCreatorsDefault;
  obj.pushLazy(asyncRequire(16312, dependencyMap.paths), merged, undefined, { presentation: "modal" });
};
