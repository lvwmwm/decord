// Module ID: 15025
// Function ID: 15026
// Name: openEditNoteModal
// Dependencies: [6188, 15026, 2121, 2]
// Exports: default

// Module 15025 (openEditNoteModal)
import asyncRequire from "asyncRequire" /* 2121 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 6188 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/user_profile/utils/native/openEditNoteModal.tsx");

export default function openEditNoteModal(merged) {
  const obj = ModalActionCreatorsDefault;
  obj.pushLazy(asyncRequire(15026, dependencyMap.paths), merged, undefined, { presentation: "modal" });
};
