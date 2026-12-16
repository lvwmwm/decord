// Module ID: 15736
// Function ID: 15737
// Name: openEditNoteModal
// Dependencies: [5757, 15737, 2124, 2]
// Exports: default

// Module 15736 (openEditNoteModal)
import asyncRequire from "asyncRequire" /* 2124 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5757 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/user_profile/utils/native/openEditNoteModal.tsx");

export default function openEditNoteModal(merged) {
  const obj = ModalActionCreatorsDefault;
  obj.pushLazy(asyncRequire(15737, dependencyMap.paths), merged, undefined, { presentation: "modal" });
};
