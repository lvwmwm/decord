// Module ID: 11470
// Function ID: 11471
// Name: showForLaterModal
// Dependencies: [11471, 11472, 5754, 11473, 2124, 2]
// Exports: showForLaterModal

// Module 11470 (showForLaterModal)
import asyncRequire from "asyncRequire" /* 2124 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5754 */;
import SavedMessagesTypes from "SavedMessagesTypes" /* 11471 */;
import MessageRemindersSeenStorage from "MessageRemindersSeenStorage" /* 11472 */;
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
  obj2.pushLazy(asyncRequire(11473, tmp2.paths), obj, "for-later-modal", { presentation: "modal" });
}
