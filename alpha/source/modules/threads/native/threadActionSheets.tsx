// Module ID: 12042
// Function ID: 12043
// Name: threadActionSheets
// Dependencies: [5835, 12043, 2128, 2]
// Exports: showThreadNotificationsBottomSheet

// Module 12042 (threadActionSheets)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/threads/native/threadActionSheets.tsx");

export function showThreadNotificationsBottomSheet(channel) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { channel };
  obj.openLazy(asyncRequire(12043, dependencyMap.paths), "ThreadNotificationsBottomSheet", obj2);
}
