// Module ID: 11696
// Function ID: 11697
// Name: showForLaterModal
// Dependencies: [11697, 11698, 5894, 11699, 2127, 2]
// Exports: showForLaterModal

// Module 11696 (showForLaterModal)
import asyncRequire from "asyncRequire" /* 2127 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5894 */;
import SavedMessagesTypes from "SavedMessagesTypes" /* 11697 */;
import MessageRemindersSeenStorage from "MessageRemindersSeenStorage" /* 11698 */;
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
  obj2.pushLazy(asyncRequire(11699, tmp2.paths), obj, "for-later-modal", { presentation: "modal" });
}
