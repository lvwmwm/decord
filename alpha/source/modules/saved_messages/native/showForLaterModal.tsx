// Module ID: 11608
// Function ID: 11609
// Name: showForLaterModal
// Dependencies: [11609, 11610, 5809, 11611, 2125, 2]
// Exports: showForLaterModal

// Module 11608 (showForLaterModal)
import asyncRequire from "asyncRequire" /* 2125 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5809 */;
import SavedMessagesTypes from "SavedMessagesTypes" /* 11609 */;
import MessageRemindersSeenStorage from "MessageRemindersSeenStorage" /* 11610 */;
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
  obj2.pushLazy(asyncRequire(11611, tmp2.paths), obj, "for-later-modal", { presentation: "modal" });
}
