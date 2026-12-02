// Module ID: 11770
// Function ID: 11771
// Name: threadActionSheets
// Dependencies: [5315, 11771, 2121, 2]
// Exports: showThreadNotificationsBottomSheet

// Module 11770 (threadActionSheets)
import asyncRequire from "asyncRequire" /* 2121 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5315 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/threads/native/threadActionSheets.tsx");

export function showThreadNotificationsBottomSheet(channel) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { channel };
  obj.openLazy(asyncRequire(11771, dependencyMap.paths), "ThreadNotificationsBottomSheet", obj2);
}
