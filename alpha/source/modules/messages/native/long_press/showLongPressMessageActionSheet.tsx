// Module ID: 11814
// Function ID: 11815
// Name: showLongPressMessageActionSheet
// Dependencies: [5581, 11815, 2123, 2]
// Exports: showLongPressMessageActionSheet

// Module 11814 (showLongPressMessageActionSheet)
import asyncRequire from "asyncRequire" /* 2123 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5581 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/messages/native/long_press/showLongPressMessageActionSheet.tsx");

export function showLongPressMessageActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(11815, dependencyMap.paths), "MessageLongPressActionSheet", arg0);
}
