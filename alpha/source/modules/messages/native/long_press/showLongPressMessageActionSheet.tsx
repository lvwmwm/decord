// Module ID: 12549
// Function ID: 12550
// Name: showLongPressMessageActionSheet
// Dependencies: [5834, 12550, 2128, 2]
// Exports: showLongPressMessageActionSheet

// Module 12549 (showLongPressMessageActionSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5834 */;
import size from "module_2" /* 2 */;

const MessageLongPressActionSheet = "MessageLongPressActionSheet";
const result = size.fileFinishedImporting("modules/messages/native/long_press/showLongPressMessageActionSheet.tsx");

export const ACTION_SHEET_KEY = "MessageLongPressActionSheet";
export function showLongPressMessageActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12550, dependencyMap.paths), MessageLongPressActionSheet, arg0);
}
