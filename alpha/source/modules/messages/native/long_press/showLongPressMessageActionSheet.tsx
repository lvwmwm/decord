// Module ID: 12218
// Function ID: 12219
// Name: showLongPressMessageActionSheet
// Dependencies: [5740, 12219, 2126, 2]
// Exports: showLongPressMessageActionSheet

// Module 12218 (showLongPressMessageActionSheet)
import asyncRequire from "asyncRequire" /* 2126 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5740 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/messages/native/long_press/showLongPressMessageActionSheet.tsx");

export function showLongPressMessageActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12219, dependencyMap.paths), "MessageLongPressActionSheet", arg0);
}
