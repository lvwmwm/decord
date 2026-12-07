// Module ID: 11507
// Function ID: 11508
// Name: showForLaterModal
// Dependencies: [11508, 11509, 5755, 11510, 2124, 2]
// Exports: showForLaterModal

// Module 11507 (showForLaterModal)
import asyncRequire from "asyncRequire" /* 2124 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5755 */;
import SavedMessagesTypes from "SavedMessagesTypes" /* 11508 */;
import MessageRemindersSeenStorage from "MessageRemindersSeenStorage" /* 11509 */;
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
  obj2.pushLazy(asyncRequire(11510, tmp2.paths), obj, "for-later-modal", { presentation: "modal" });
}
