// Module ID: 11781
// Function ID: 11782
// Name: showForLaterModal
// Dependencies: [11782, 11783, 6188, 11784, 2121, 2]
// Exports: showForLaterModal

// Module 11781 (showForLaterModal)
import asyncRequire from "asyncRequire" /* 2121 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 6188 */;
import SavedMessagesTypes from "SavedMessagesTypes" /* 11782 */;
import MessageRemindersSeenStorage from "MessageRemindersSeenStorage" /* 11783 */;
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
  obj2.pushLazy(asyncRequire(11784, tmp2.paths), obj, "for-later-modal", { presentation: "modal" });
}
