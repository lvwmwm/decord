// Module ID: 11497
// Function ID: 11498
// Name: threadActionSheets
// Dependencies: [5617, 11498, 2124, 2]
// Exports: showThreadNotificationsBottomSheet

// Module 11497 (threadActionSheets)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5617 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/threads/native/threadActionSheets.tsx");

export function showThreadNotificationsBottomSheet(channel) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { channel };
  obj.openLazy(asyncRequire(11498, dependencyMap.paths), "ThreadNotificationsBottomSheet", obj2);
}
