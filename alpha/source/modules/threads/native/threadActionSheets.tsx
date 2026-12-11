// Module ID: 11576
// Function ID: 11577
// Name: threadActionSheets
// Dependencies: [5671, 11577, 2125, 2]
// Exports: showThreadNotificationsBottomSheet

// Module 11576 (threadActionSheets)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/threads/native/threadActionSheets.tsx");

export function showThreadNotificationsBottomSheet(channel) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { channel };
  obj.openLazy(asyncRequire(11577, dependencyMap.paths), "ThreadNotificationsBottomSheet", obj2);
}
