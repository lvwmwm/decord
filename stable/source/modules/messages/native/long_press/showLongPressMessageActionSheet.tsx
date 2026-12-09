// Module ID: 12270
// Function ID: 12271
// Name: showLongPressMessageActionSheet
// Dependencies: [5315, 12271, 2121, 2]
// Exports: showLongPressMessageActionSheet

// Module 12270 (showLongPressMessageActionSheet)
import asyncRequire from "asyncRequire" /* 2121 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5315 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/messages/native/long_press/showLongPressMessageActionSheet.tsx");

export function showLongPressMessageActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12271, dependencyMap.paths), "MessageLongPressActionSheet", arg0);
}
