// Module ID: 12025
// Function ID: 12026
// Name: threadActionSheets
// Dependencies: [5834, 12026, 2128, 2]
// Exports: showThreadNotificationsBottomSheet

// Module 12025 (threadActionSheets)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5834 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/threads/native/threadActionSheets.tsx");

export function showThreadNotificationsBottomSheet(channel) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { channel };
  obj.openLazy(asyncRequire(12026, dependencyMap.paths), "ThreadNotificationsBottomSheet", obj2);
}
