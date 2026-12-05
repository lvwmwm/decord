// Module ID: 11934
// Function ID: 11935
// Name: showLongPressMessageActionSheet
// Dependencies: [5616, 11935, 2124, 2]
// Exports: showLongPressMessageActionSheet

// Module 11934 (showLongPressMessageActionSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5616 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/messages/native/long_press/showLongPressMessageActionSheet.tsx");

export function showLongPressMessageActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(11935, dependencyMap.paths), "MessageLongPressActionSheet", arg0);
}
