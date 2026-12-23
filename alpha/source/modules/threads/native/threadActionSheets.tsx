// Module ID: 12018
// Function ID: 12019
// Name: threadActionSheets
// Dependencies: [5832, 12019, 2128, 2]
// Exports: showThreadNotificationsBottomSheet

// Module 12018 (threadActionSheets)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5832 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/threads/native/threadActionSheets.tsx");

export function showThreadNotificationsBottomSheet(channel) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { channel };
  obj.openLazy(asyncRequire(12019, dependencyMap.paths), "ThreadNotificationsBottomSheet", obj2);
}
