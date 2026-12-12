// Module ID: 11601
// Function ID: 11602
// Name: showForLaterModal
// Dependencies: [11602, 11603, 5809, 11604, 2125, 2]
// Exports: showForLaterModal

// Module 11601 (showForLaterModal)
import asyncRequire from "asyncRequire" /* 2125 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5809 */;
import SavedMessagesTypes from "SavedMessagesTypes" /* 11602 */;
import MessageRemindersSeenStorage from "MessageRemindersSeenStorage" /* 11603 */;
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
  obj2.pushLazy(asyncRequire(11604, tmp2.paths), obj, "for-later-modal", { presentation: "modal" });
}
