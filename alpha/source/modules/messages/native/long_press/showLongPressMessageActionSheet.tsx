// Module ID: 11971
// Function ID: 11972
// Name: showLongPressMessageActionSheet
// Dependencies: [5617, 11972, 2124, 2]
// Exports: showLongPressMessageActionSheet

// Module 11971 (showLongPressMessageActionSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5617 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/messages/native/long_press/showLongPressMessageActionSheet.tsx");

export function showLongPressMessageActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(11972, dependencyMap.paths), "MessageLongPressActionSheet", arg0);
}
