// Module ID: 11686
// Function ID: 11687
// Name: threadActionSheets
// Dependencies: [5755, 11687, 2127, 2]
// Exports: showThreadNotificationsBottomSheet

// Module 11686 (threadActionSheets)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5755 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/threads/native/threadActionSheets.tsx");

export function showThreadNotificationsBottomSheet(channel) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { channel };
  obj.openLazy(asyncRequire(11687, dependencyMap.paths), "ThreadNotificationsBottomSheet", obj2);
}
