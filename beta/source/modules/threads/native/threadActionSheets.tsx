// Module ID: 11499
// Function ID: 11500
// Name: threadActionSheets
// Dependencies: [5619, 11500, 2124, 2]
// Exports: showThreadNotificationsBottomSheet

// Module 11499 (threadActionSheets)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5619 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/threads/native/threadActionSheets.tsx");

export function showThreadNotificationsBottomSheet(channel) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { channel };
  obj.openLazy(asyncRequire(11500, dependencyMap.paths), "ThreadNotificationsBottomSheet", obj2);
}
