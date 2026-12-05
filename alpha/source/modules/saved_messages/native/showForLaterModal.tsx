// Module ID: 11420
// Function ID: 11421
// Name: showForLaterModal
// Dependencies: [11421, 11422, 5783, 11423, 2124, 2]
// Exports: showForLaterModal

// Module 11420 (showForLaterModal)
import asyncRequire from "asyncRequire" /* 2124 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5783 */;
import SavedMessagesTypes from "SavedMessagesTypes" /* 11421 */;
import MessageRemindersSeenStorage from "MessageRemindersSeenStorage" /* 11422 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/saved_messages/native/showForLaterModal.tsx");

export function showForLaterModal(BOOKMARK) {
  const tmp2 = dependencyMap;
  if (BOOKMARK === SavedMessagesTypes.SavedMessageSortTypes.REMINDER) {
    const tmpResult = MessageRemindersSeenStorage;
    tmpResult.markRemindersSeen();
  }
  const obj = { type: BOOKMARK };
  const obj2 = ModalActionCreatorsDefault;
  obj2.pushLazy(asyncRequire(11423, tmp2.paths), obj, "for-later-modal", { presentation: "modal" });
}
