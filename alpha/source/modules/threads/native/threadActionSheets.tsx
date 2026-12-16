// Module ID: 11676
// Function ID: 11677
// Name: threadActionSheets
// Dependencies: [5740, 11677, 2126, 2]
// Exports: showThreadNotificationsBottomSheet

// Module 11676 (threadActionSheets)
import asyncRequire from "asyncRequire" /* 2126 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5740 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/threads/native/threadActionSheets.tsx");

export function showThreadNotificationsBottomSheet(channel) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { channel };
  obj.openLazy(asyncRequire(11677, dependencyMap.paths), "ThreadNotificationsBottomSheet", obj2);
}
