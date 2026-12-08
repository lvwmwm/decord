// Module ID: 15748
// Function ID: 15749
// Name: openEditNoteModal
// Dependencies: [5758, 15749, 2124, 2]
// Exports: default

// Module 15748 (openEditNoteModal)
import asyncRequire from "asyncRequire" /* 2124 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5758 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/user_profile/utils/native/openEditNoteModal.tsx");

export default function openEditNoteModal(merged) {
  const obj = ModalActionCreatorsDefault;
  obj.pushLazy(asyncRequire(15749, dependencyMap.paths), merged, undefined, { presentation: "modal" });
};
