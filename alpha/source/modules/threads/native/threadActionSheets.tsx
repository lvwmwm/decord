// Module ID: 12159
// Function ID: 12160
// Name: threadActionSheets
// Dependencies: [5835, 12160, 2128, 2]
// Exports: showThreadNotificationsBottomSheet

// Module 12159 (threadActionSheets)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/threads/native/threadActionSheets.tsx");

export function showThreadNotificationsBottomSheet(channel) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { channel };
  obj.openLazy(asyncRequire(12160, dependencyMap.paths), "ThreadNotificationsBottomSheet", obj2);
}
