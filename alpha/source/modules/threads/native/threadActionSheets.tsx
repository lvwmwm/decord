// Module ID: 12020
// Function ID: 12021
// Name: threadActionSheets
// Dependencies: [5834, 12021, 2128, 2]
// Exports: showThreadNotificationsBottomSheet

// Module 12020 (threadActionSheets)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5834 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/threads/native/threadActionSheets.tsx");

export function showThreadNotificationsBottomSheet(channel) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { channel };
  obj.openLazy(asyncRequire(12021, dependencyMap.paths), "ThreadNotificationsBottomSheet", obj2);
}
