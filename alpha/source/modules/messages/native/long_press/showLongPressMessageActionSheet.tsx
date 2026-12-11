// Module ID: 12058
// Function ID: 12059
// Name: showLongPressMessageActionSheet
// Dependencies: [5668, 12059, 2125, 2]
// Exports: showLongPressMessageActionSheet

// Module 12058 (showLongPressMessageActionSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5668 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/messages/native/long_press/showLongPressMessageActionSheet.tsx");

export function showLongPressMessageActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12059, dependencyMap.paths), "MessageLongPressActionSheet", arg0);
}
