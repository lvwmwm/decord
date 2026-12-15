// Module ID: 12089
// Function ID: 12090
// Name: showLongPressMessageActionSheet
// Dependencies: [5671, 12090, 2125, 2]
// Exports: showLongPressMessageActionSheet

// Module 12089 (showLongPressMessageActionSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/messages/native/long_press/showLongPressMessageActionSheet.tsx");

export function showLongPressMessageActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12090, dependencyMap.paths), "MessageLongPressActionSheet", arg0);
}
