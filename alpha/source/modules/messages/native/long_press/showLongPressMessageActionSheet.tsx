// Module ID: 12220
// Function ID: 12221
// Name: showLongPressMessageActionSheet
// Dependencies: [5740, 12221, 2126, 2]
// Exports: showLongPressMessageActionSheet

// Module 12220 (showLongPressMessageActionSheet)
import asyncRequire from "asyncRequire" /* 2126 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5740 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/messages/native/long_press/showLongPressMessageActionSheet.tsx");

export function showLongPressMessageActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12221, dependencyMap.paths), "MessageLongPressActionSheet", arg0);
}
