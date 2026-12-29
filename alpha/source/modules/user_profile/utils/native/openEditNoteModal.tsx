// Module ID: 16383
// Function ID: 16384
// Name: openEditNoteModal
// Dependencies: [5974, 16384, 2128, 2]
// Exports: default

// Module 16383 (openEditNoteModal)
import asyncRequire from "asyncRequire" /* 2128 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5974 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/user_profile/utils/native/openEditNoteModal.tsx");

export default function openEditNoteModal(merged) {
  const obj = ModalActionCreatorsDefault;
  obj.pushLazy(asyncRequire(16384, dependencyMap.paths), merged, undefined, { presentation: "modal" });
};
