// Module ID: 11686
// Function ID: 11687
// Name: showForLaterModal
// Dependencies: [11687, 11688, 5878, 11689, 2126, 2]
// Exports: showForLaterModal

// Module 11686 (showForLaterModal)
import asyncRequire from "asyncRequire" /* 2126 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5878 */;
import SavedMessagesTypes from "SavedMessagesTypes" /* 11687 */;
import MessageRemindersSeenStorage from "MessageRemindersSeenStorage" /* 11688 */;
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
  obj2.pushLazy(asyncRequire(11689, tmp2.paths), obj, "for-later-modal", { presentation: "modal" });
}
