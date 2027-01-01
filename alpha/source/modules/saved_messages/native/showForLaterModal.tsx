// Module ID: 12180
// Function ID: 12181
// Name: showForLaterModal
// Dependencies: [12181, 12182, 5974, 12183, 2128, 2]
// Exports: showForLaterModal

// Module 12180 (showForLaterModal)
import asyncRequire from "asyncRequire" /* 2128 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5974 */;
import SavedMessagesTypes from "SavedMessagesTypes" /* 12181 */;
import MessageRemindersSeenStorage from "MessageRemindersSeenStorage" /* 12182 */;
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
  obj2.pushLazy(asyncRequire(12183, tmp2.paths), obj, "for-later-modal", { presentation: "modal" });
}
