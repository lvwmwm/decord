// Module ID: 12071
// Function ID: 12072
// Name: showLongPressMessageActionSheet
// Dependencies: [5671, 12072, 2125, 2]
// Exports: showLongPressMessageActionSheet

// Module 12071 (showLongPressMessageActionSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/messages/native/long_press/showLongPressMessageActionSheet.tsx");

export function showLongPressMessageActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12072, dependencyMap.paths), "MessageLongPressActionSheet", arg0);
}
