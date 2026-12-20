// Module ID: 16182
// Function ID: 16183
// Name: openEditNoteModal
// Dependencies: [5875, 16183, 2127, 2]
// Exports: default

// Module 16182 (openEditNoteModal)
import asyncRequire from "asyncRequire" /* 2127 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5875 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/user_profile/utils/native/openEditNoteModal.tsx");

export default function openEditNoteModal(merged) {
  const obj = ModalActionCreatorsDefault;
  obj.pushLazy(asyncRequire(16183, dependencyMap.paths), merged, undefined, { presentation: "modal" });
};
