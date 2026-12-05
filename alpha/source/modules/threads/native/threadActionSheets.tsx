// Module ID: 11410
// Function ID: 11411
// Name: threadActionSheets
// Dependencies: [5645, 11411, 2124, 2]
// Exports: showThreadNotificationsBottomSheet

// Module 11410 (threadActionSheets)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5645 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/threads/native/threadActionSheets.tsx");

export function showThreadNotificationsBottomSheet(channel) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { channel };
  obj.openLazy(asyncRequire(11411, dependencyMap.paths), "ThreadNotificationsBottomSheet", obj2);
}
