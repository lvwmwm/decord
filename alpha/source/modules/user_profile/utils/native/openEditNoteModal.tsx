// Module ID: 15863
// Function ID: 15864
// Name: openEditNoteModal
// Dependencies: [5809, 15864, 2125, 2]
// Exports: default

// Module 15863 (openEditNoteModal)
import asyncRequire from "asyncRequire" /* 2125 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5809 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/user_profile/utils/native/openEditNoteModal.tsx");

export default function openEditNoteModal(merged) {
  const obj = ModalActionCreatorsDefault;
  obj.pushLazy(asyncRequire(15864, dependencyMap.paths), merged, undefined, { presentation: "modal" });
};
