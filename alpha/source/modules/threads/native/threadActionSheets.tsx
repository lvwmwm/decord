// Module ID: 11460
// Function ID: 11461
// Name: threadActionSheets
// Dependencies: [5616, 11461, 2124, 2]
// Exports: showThreadNotificationsBottomSheet

// Module 11460 (threadActionSheets)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5616 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/threads/native/threadActionSheets.tsx");

export function showThreadNotificationsBottomSheet(channel) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { channel };
  obj.openLazy(asyncRequire(11461, dependencyMap.paths), "ThreadNotificationsBottomSheet", obj2);
}
