// Module ID: 16323
// Function ID: 16324
// Name: openEditNoteModal
// Dependencies: [5973, 16324, 2128, 2]
// Exports: default

// Module 16323 (openEditNoteModal)
import asyncRequire from "asyncRequire" /* 2128 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5973 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/user_profile/utils/native/openEditNoteModal.tsx");

export default function openEditNoteModal(merged) {
  const obj = ModalActionCreatorsDefault;
  obj.pushLazy(asyncRequire(16324, dependencyMap.paths), merged, undefined, { presentation: "modal" });
};
