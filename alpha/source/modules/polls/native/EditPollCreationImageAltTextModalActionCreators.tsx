// Module ID: 13215
// Function ID: 13216
// Name: EditPollCreationImageAltTextModalActionCreators
// Dependencies: [5809, 13216, 2125, 2]
// Exports: closeEditPollCreationImageAltTextModal, openEditPollCreationImageAltTextModal

// Module 13215 (EditPollCreationImageAltTextModalActionCreators)
import asyncRequire from "asyncRequire" /* 2125 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5809 */;
import size from "module_2" /* 2 */;

let c3 = "edit-poll-creation-image-alt-text-modal";
const result = size.fileFinishedImporting("modules/polls/native/EditPollCreationImageAltTextModalActionCreators.tsx");

export function openEditPollCreationImageAltTextModal(merged) {
  const obj = ModalActionCreatorsDefault;
  obj.pushLazy(asyncRequire(13216, dependencyMap.paths), merged, c3);
}
export function closeEditPollCreationImageAltTextModal() {
  const obj = ModalActionCreatorsDefault;
  obj.popWithKey(c3);
}
