// Module ID: 11506
// Function ID: 11507
// Name: threadActionSheets
// Dependencies: [5620, 11507, 2124, 2]
// Exports: showThreadNotificationsBottomSheet

// Module 11506 (threadActionSheets)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5620 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/threads/native/threadActionSheets.tsx");

export function showThreadNotificationsBottomSheet(channel) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { channel };
  obj.openLazy(asyncRequire(11507, dependencyMap.paths), "ThreadNotificationsBottomSheet", obj2);
}
