// Module ID: 11409
// Function ID: 11410
// Name: threadActionSheets
// Dependencies: [5645, 11410, 2124, 2]
// Exports: showThreadNotificationsBottomSheet

// Module 11409 (threadActionSheets)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5645 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/threads/native/threadActionSheets.tsx");

export function showThreadNotificationsBottomSheet(channel) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { channel };
  obj.openLazy(asyncRequire(11410, dependencyMap.paths), "ThreadNotificationsBottomSheet", obj2);
}
