// Module ID: 12015
// Function ID: 12016
// Name: showLongPressMessageActionSheet
// Dependencies: [5634, 12016, 2125, 2]
// Exports: showLongPressMessageActionSheet

// Module 12015 (showLongPressMessageActionSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5634 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/messages/native/long_press/showLongPressMessageActionSheet.tsx");

export function showLongPressMessageActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12016, dependencyMap.paths), "MessageLongPressActionSheet", arg0);
}
