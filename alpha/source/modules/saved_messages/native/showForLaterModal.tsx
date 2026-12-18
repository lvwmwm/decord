// Module ID: 11717
// Function ID: 11718
// Name: showForLaterModal
// Dependencies: [11718, 11719, 5903, 11720, 2127, 2]
// Exports: showForLaterModal

// Module 11717 (showForLaterModal)
import asyncRequire from "asyncRequire" /* 2127 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5903 */;
import SavedMessagesTypes from "SavedMessagesTypes" /* 11718 */;
import MessageRemindersSeenStorage from "MessageRemindersSeenStorage" /* 11719 */;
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
  obj2.pushLazy(asyncRequire(11720, tmp2.paths), obj, "for-later-modal", { presentation: "modal" });
}
