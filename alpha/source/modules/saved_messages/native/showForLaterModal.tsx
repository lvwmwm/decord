// Module ID: 11914
// Function ID: 11915
// Name: showForLaterModal
// Dependencies: [11915, 11916, 5875, 11917, 2127, 2]
// Exports: showForLaterModal

// Module 11914 (showForLaterModal)
import asyncRequire from "asyncRequire" /* 2127 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5875 */;
import SavedMessagesTypes from "SavedMessagesTypes" /* 11915 */;
import MessageRemindersSeenStorage from "MessageRemindersSeenStorage" /* 11916 */;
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
  obj2.pushLazy(asyncRequire(11917, tmp2.paths), obj, "for-later-modal", { presentation: "modal" });
}
