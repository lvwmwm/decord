// Module ID: 15998
// Function ID: 15999
// Name: openEditNoteModal
// Dependencies: [5894, 15999, 2127, 2]
// Exports: default

// Module 15998 (openEditNoteModal)
import asyncRequire from "asyncRequire" /* 2127 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5894 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/user_profile/utils/native/openEditNoteModal.tsx");

export default function openEditNoteModal(merged) {
  const obj = ModalActionCreatorsDefault;
  obj.pushLazy(asyncRequire(15999, dependencyMap.paths), merged, undefined, { presentation: "modal" });
};
