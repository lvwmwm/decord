// Module ID: 12555
// Function ID: 12556
// Name: showLongPressMessageActionSheet
// Dependencies: [5834, 12556, 2128, 2]
// Exports: showLongPressMessageActionSheet

// Module 12555 (showLongPressMessageActionSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5834 */;
import size from "module_2" /* 2 */;

const MessageLongPressActionSheet = "MessageLongPressActionSheet";
const result = size.fileFinishedImporting("modules/messages/native/long_press/showLongPressMessageActionSheet.tsx");

export const ACTION_SHEET_KEY = "MessageLongPressActionSheet";
export function showLongPressMessageActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12556, dependencyMap.paths), MessageLongPressActionSheet, arg0);
}
