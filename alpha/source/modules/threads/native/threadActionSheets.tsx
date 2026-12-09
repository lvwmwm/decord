// Module ID: 11526
// Function ID: 11527
// Name: threadActionSheets
// Dependencies: [5634, 11527, 2125, 2]
// Exports: showThreadNotificationsBottomSheet

// Module 11526 (threadActionSheets)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5634 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/threads/native/threadActionSheets.tsx");

export function showThreadNotificationsBottomSheet(channel) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { channel };
  obj.openLazy(asyncRequire(11527, dependencyMap.paths), "ThreadNotificationsBottomSheet", obj2);
}
