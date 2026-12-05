// Module ID: 15679
// Function ID: 15680
// Name: openEditNoteModal
// Dependencies: [5754, 15680, 2124, 2]
// Exports: default

// Module 15679 (openEditNoteModal)
import asyncRequire from "asyncRequire" /* 2124 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5754 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/user_profile/utils/native/openEditNoteModal.tsx");

export default function openEditNoteModal(merged) {
  const obj = ModalActionCreatorsDefault;
  obj.pushLazy(asyncRequire(15680, dependencyMap.paths), merged, undefined, { presentation: "modal" });
};
