// Module ID: 15957
// Function ID: 15958
// Name: openEditNoteModal
// Dependencies: [5878, 15958, 2126, 2]
// Exports: default

// Module 15957 (openEditNoteModal)
import asyncRequire from "asyncRequire" /* 2126 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5878 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/user_profile/utils/native/openEditNoteModal.tsx");

export default function openEditNoteModal(merged) {
  const obj = ModalActionCreatorsDefault;
  obj.pushLazy(asyncRequire(15958, dependencyMap.paths), merged, undefined, { presentation: "modal" });
};
