// Module ID: 12169
// Function ID: 12170
// Name: showForLaterModal
// Dependencies: [12170, 12171, 5974, 12172, 2128, 2]
// Exports: showForLaterModal

// Module 12169 (showForLaterModal)
import asyncRequire from "asyncRequire" /* 2128 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5974 */;
import SavedMessagesTypes from "SavedMessagesTypes" /* 12170 */;
import MessageRemindersSeenStorage from "MessageRemindersSeenStorage" /* 12171 */;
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
  obj2.pushLazy(asyncRequire(12172, tmp2.paths), obj, "for-later-modal", { presentation: "modal" });
}
