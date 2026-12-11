// Module ID: 11574
// Function ID: 11575
// Name: showForLaterModal
// Dependencies: [11575, 11576, 5806, 11577, 2125, 2]
// Exports: showForLaterModal

// Module 11574 (showForLaterModal)
import asyncRequire from "asyncRequire" /* 2125 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5806 */;
import SavedMessagesTypes from "SavedMessagesTypes" /* 11575 */;
import MessageRemindersSeenStorage from "MessageRemindersSeenStorage" /* 11576 */;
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
  obj2.pushLazy(asyncRequire(11577, tmp2.paths), obj, "for-later-modal", { presentation: "modal" });
}
