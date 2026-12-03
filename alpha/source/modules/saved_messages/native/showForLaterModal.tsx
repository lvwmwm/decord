// Module ID: 11352
// Function ID: 11353
// Name: showForLaterModal
// Dependencies: [11353, 11354, 5719, 11355, 2123, 2]
// Exports: showForLaterModal

// Module 11352 (showForLaterModal)
import asyncRequire from "asyncRequire" /* 2123 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5719 */;
import SavedMessagesTypes from "SavedMessagesTypes" /* 11353 */;
import MessageRemindersSeenStorage from "MessageRemindersSeenStorage" /* 11354 */;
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
  obj2.pushLazy(asyncRequire(11355, tmp2.paths), obj, "for-later-modal", { presentation: "modal" });
}
