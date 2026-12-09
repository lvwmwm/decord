// Module ID: 11509
// Function ID: 11510
// Name: showForLaterModal
// Dependencies: [11510, 11511, 5757, 11512, 2124, 2]
// Exports: showForLaterModal

// Module 11509 (showForLaterModal)
import asyncRequire from "asyncRequire" /* 2124 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5757 */;
import SavedMessagesTypes from "SavedMessagesTypes" /* 11510 */;
import MessageRemindersSeenStorage from "MessageRemindersSeenStorage" /* 11511 */;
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
  obj2.pushLazy(asyncRequire(11512, tmp2.paths), obj, "for-later-modal", { presentation: "modal" });
}
