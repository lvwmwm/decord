// Module ID: 11564
// Function ID: 11565
// Name: threadActionSheets
// Dependencies: [5668, 11565, 2125, 2]
// Exports: showThreadNotificationsBottomSheet

// Module 11564 (threadActionSheets)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5668 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/threads/native/threadActionSheets.tsx");

export function showThreadNotificationsBottomSheet(channel) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { channel };
  obj.openLazy(asyncRequire(11565, dependencyMap.paths), "ThreadNotificationsBottomSheet", obj2);
}
