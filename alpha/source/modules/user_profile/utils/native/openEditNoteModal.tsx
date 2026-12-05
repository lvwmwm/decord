// Module ID: 15609
// Function ID: 15610
// Name: openEditNoteModal
// Dependencies: [5783, 15610, 2124, 2]
// Exports: default

// Module 15609 (openEditNoteModal)
import asyncRequire from "asyncRequire" /* 2124 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5783 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/user_profile/utils/native/openEditNoteModal.tsx");

export default function openEditNoteModal(merged) {
  const obj = ModalActionCreatorsDefault;
  obj.pushLazy(asyncRequire(15610, dependencyMap.paths), merged, undefined, { presentation: "modal" });
};
