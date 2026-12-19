// Module ID: 11871
// Function ID: 11872
// Name: showForLaterModal
// Dependencies: [11872, 11873, 5875, 11874, 2127, 2]
// Exports: showForLaterModal

// Module 11871 (showForLaterModal)
import asyncRequire from "asyncRequire" /* 2127 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5875 */;
import SavedMessagesTypes from "SavedMessagesTypes" /* 11872 */;
import MessageRemindersSeenStorage from "MessageRemindersSeenStorage" /* 11873 */;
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
  obj2.pushLazy(asyncRequire(11874, tmp2.paths), obj, "for-later-modal", { presentation: "modal" });
}
