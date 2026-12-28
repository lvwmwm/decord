// Module ID: 12035
// Function ID: 12036
// Name: showForLaterModal
// Dependencies: [12036, 12037, 5973, 12038, 2128, 2]
// Exports: showForLaterModal

// Module 12035 (showForLaterModal)
import asyncRequire from "asyncRequire" /* 2128 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5973 */;
import SavedMessagesTypes from "SavedMessagesTypes" /* 12036 */;
import MessageRemindersSeenStorage from "MessageRemindersSeenStorage" /* 12037 */;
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
  obj2.pushLazy(asyncRequire(12038, tmp2.paths), obj, "for-later-modal", { presentation: "modal" });
}
