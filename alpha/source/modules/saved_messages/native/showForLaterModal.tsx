// Module ID: 11536
// Function ID: 11537
// Name: showForLaterModal
// Dependencies: [11537, 11538, 5772, 11539, 2125, 2]
// Exports: showForLaterModal

// Module 11536 (showForLaterModal)
import asyncRequire from "asyncRequire" /* 2125 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5772 */;
import SavedMessagesTypes from "SavedMessagesTypes" /* 11537 */;
import MessageRemindersSeenStorage from "MessageRemindersSeenStorage" /* 11538 */;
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
  obj2.pushLazy(asyncRequire(11539, tmp2.paths), obj, "for-later-modal", { presentation: "modal" });
}
