// Module ID: 11723
// Function ID: 11724
// Name: showForLaterModal
// Dependencies: [11724, 11725, 6131, 11726, 2121, 2]
// Exports: showForLaterModal

// Module 11723 (showForLaterModal)
import asyncRequire from "asyncRequire" /* 2121 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 6131 */;
import SavedMessagesTypes from "SavedMessagesTypes" /* 11724 */;
import MessageRemindersSeenStorage from "MessageRemindersSeenStorage" /* 11725 */;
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
  obj2.pushLazy(asyncRequire(11726, tmp2.paths), obj, "for-later-modal", { presentation: "modal" });
}
