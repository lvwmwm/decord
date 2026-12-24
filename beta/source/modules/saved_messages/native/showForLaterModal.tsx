// Module ID: 12028
// Function ID: 12029
// Name: showForLaterModal
// Dependencies: [12029, 12030, 5971, 12031, 2128, 2]
// Exports: showForLaterModal

// Module 12028 (showForLaterModal)
import asyncRequire from "asyncRequire" /* 2128 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5971 */;
import SavedMessagesTypes from "SavedMessagesTypes" /* 12029 */;
import MessageRemindersSeenStorage from "MessageRemindersSeenStorage" /* 12030 */;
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
  obj2.pushLazy(asyncRequire(12031, tmp2.paths), obj, "for-later-modal", { presentation: "modal" });
}
