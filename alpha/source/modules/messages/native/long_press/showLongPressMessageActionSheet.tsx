// Module ID: 12547
// Function ID: 12548
// Name: showLongPressMessageActionSheet
// Dependencies: [5832, 12548, 2128, 2]
// Exports: showLongPressMessageActionSheet

// Module 12547 (showLongPressMessageActionSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5832 */;
import size from "module_2" /* 2 */;

const MessageLongPressActionSheet = "MessageLongPressActionSheet";
const result = size.fileFinishedImporting("modules/messages/native/long_press/showLongPressMessageActionSheet.tsx");

export const ACTION_SHEET_KEY = "MessageLongPressActionSheet";
export function showLongPressMessageActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12548, dependencyMap.paths), MessageLongPressActionSheet, arg0);
}
