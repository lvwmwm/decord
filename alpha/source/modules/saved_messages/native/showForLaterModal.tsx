// Module ID: 11516
// Function ID: 11517
// Name: showForLaterModal
// Dependencies: [11517, 11518, 5758, 11519, 2124, 2]
// Exports: showForLaterModal

// Module 11516 (showForLaterModal)
import asyncRequire from "asyncRequire" /* 2124 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5758 */;
import SavedMessagesTypes from "SavedMessagesTypes" /* 11517 */;
import MessageRemindersSeenStorage from "MessageRemindersSeenStorage" /* 11518 */;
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
  obj2.pushLazy(asyncRequire(11519, tmp2.paths), obj, "for-later-modal", { presentation: "modal" });
}
