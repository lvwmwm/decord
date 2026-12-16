// Module ID: 11973
// Function ID: 11974
// Name: showLongPressMessageActionSheet
// Dependencies: [5619, 11974, 2124, 2]
// Exports: showLongPressMessageActionSheet

// Module 11973 (showLongPressMessageActionSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5619 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/messages/native/long_press/showLongPressMessageActionSheet.tsx");

export function showLongPressMessageActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(11974, dependencyMap.paths), "MessageLongPressActionSheet", arg0);
}
