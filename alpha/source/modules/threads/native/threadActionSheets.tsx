// Module ID: 11707
// Function ID: 11708
// Name: threadActionSheets
// Dependencies: [5764, 11708, 2127, 2]
// Exports: showThreadNotificationsBottomSheet

// Module 11707 (threadActionSheets)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5764 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/threads/native/threadActionSheets.tsx");

export function showThreadNotificationsBottomSheet(channel) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { channel };
  obj.openLazy(asyncRequire(11708, dependencyMap.paths), "ThreadNotificationsBottomSheet", obj2);
}
