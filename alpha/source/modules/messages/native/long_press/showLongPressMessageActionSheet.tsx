// Module ID: 12261
// Function ID: 12262
// Name: showLongPressMessageActionSheet
// Dependencies: [5764, 12262, 2127, 2]
// Exports: showLongPressMessageActionSheet

// Module 12261 (showLongPressMessageActionSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5764 */;
import size from "module_2" /* 2 */;

const MessageLongPressActionSheet = "MessageLongPressActionSheet";
const result = size.fileFinishedImporting("modules/messages/native/long_press/showLongPressMessageActionSheet.tsx");

export const ACTION_SHEET_KEY = "MessageLongPressActionSheet";
export function showLongPressMessageActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12262, dependencyMap.paths), MessageLongPressActionSheet, arg0);
}
