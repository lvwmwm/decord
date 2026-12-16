// Module ID: 11674
// Function ID: 11675
// Name: threadActionSheets
// Dependencies: [5740, 11675, 2126, 2]
// Exports: showThreadNotificationsBottomSheet

// Module 11674 (threadActionSheets)
import asyncRequire from "asyncRequire" /* 2126 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5740 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/threads/native/threadActionSheets.tsx");

export function showThreadNotificationsBottomSheet(channel) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { channel };
  obj.openLazy(asyncRequire(11675, dependencyMap.paths), "ThreadNotificationsBottomSheet", obj2);
}
