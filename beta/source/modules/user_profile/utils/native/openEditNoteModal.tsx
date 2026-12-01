// Module ID: 14968
// Function ID: 14969
// Name: openEditNoteModal
// Dependencies: [6131, 14969, 2121, 2]
// Exports: default

// Module 14968 (openEditNoteModal)
import asyncRequire from "asyncRequire" /* 2121 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 6131 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/user_profile/utils/native/openEditNoteModal.tsx");

export default function openEditNoteModal(merged) {
  const obj = ModalActionCreatorsDefault;
  obj.pushLazy(asyncRequire(14969, dependencyMap.paths), merged, undefined, { presentation: "modal" });
};
