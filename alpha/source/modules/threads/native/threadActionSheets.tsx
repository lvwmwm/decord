// Module ID: 11904
// Function ID: 11905
// Name: threadActionSheets
// Dependencies: [5736, 11905, 2127, 2]
// Exports: showThreadNotificationsBottomSheet

// Module 11904 (threadActionSheets)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5736 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/threads/native/threadActionSheets.tsx");

export function showThreadNotificationsBottomSheet(channel) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { channel };
  obj.openLazy(asyncRequire(11905, dependencyMap.paths), "ThreadNotificationsBottomSheet", obj2);
}
