// Module ID: 11342
// Function ID: 11343
// Name: threadActionSheets
// Dependencies: [5581, 11343, 2123, 2]
// Exports: showThreadNotificationsBottomSheet

// Module 11342 (threadActionSheets)
import asyncRequire from "asyncRequire" /* 2123 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5581 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/threads/native/threadActionSheets.tsx");

export function showThreadNotificationsBottomSheet(channel) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { channel };
  obj.openLazy(asyncRequire(11343, dependencyMap.paths), "ThreadNotificationsBottomSheet", obj2);
}
