// Module ID: 12030
// Function ID: 12031
// Name: showForLaterModal
// Dependencies: [12031, 12032, 5973, 12033, 2128, 2]
// Exports: showForLaterModal

// Module 12030 (showForLaterModal)
import asyncRequire from "asyncRequire" /* 2128 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5973 */;
import SavedMessagesTypes from "SavedMessagesTypes" /* 12031 */;
import MessageRemindersSeenStorage from "MessageRemindersSeenStorage" /* 12032 */;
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
  obj2.pushLazy(asyncRequire(12033, tmp2.paths), obj, "for-later-modal", { presentation: "modal" });
}
