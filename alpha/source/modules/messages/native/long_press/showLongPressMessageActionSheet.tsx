// Module ID: 12433
// Function ID: 12434
// Name: showLongPressMessageActionSheet
// Dependencies: [5736, 12434, 2127, 2]
// Exports: showLongPressMessageActionSheet

// Module 12433 (showLongPressMessageActionSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5736 */;
import size from "module_2" /* 2 */;

const MessageLongPressActionSheet = "MessageLongPressActionSheet";
const result = size.fileFinishedImporting("modules/messages/native/long_press/showLongPressMessageActionSheet.tsx");

export const ACTION_SHEET_KEY = "MessageLongPressActionSheet";
export function showLongPressMessageActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12434, dependencyMap.paths), MessageLongPressActionSheet, arg0);
}
