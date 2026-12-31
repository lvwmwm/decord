// Module ID: 16469
// Function ID: 16470
// Name: openEditNoteModal
// Dependencies: [5974, 16470, 2128, 2]
// Exports: default

// Module 16469 (openEditNoteModal)
import asyncRequire from "asyncRequire" /* 2128 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5974 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/user_profile/utils/native/openEditNoteModal.tsx");

export default function openEditNoteModal(merged) {
  const obj = ModalActionCreatorsDefault;
  obj.pushLazy(asyncRequire(16470, dependencyMap.paths), merged, undefined, { presentation: "modal" });
};
