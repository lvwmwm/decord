// Module ID: 12087
// Function ID: 12088
// Name: showLongPressMessageActionSheet
// Dependencies: [5671, 12088, 2125, 2]
// Exports: showLongPressMessageActionSheet

// Module 12087 (showLongPressMessageActionSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/messages/native/long_press/showLongPressMessageActionSheet.tsx");

export function showLongPressMessageActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12088, dependencyMap.paths), "MessageLongPressActionSheet", arg0);
}
