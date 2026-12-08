// Module ID: 11980
// Function ID: 11981
// Name: showLongPressMessageActionSheet
// Dependencies: [5620, 11981, 2124, 2]
// Exports: showLongPressMessageActionSheet

// Module 11980 (showLongPressMessageActionSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5620 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/messages/native/long_press/showLongPressMessageActionSheet.tsx");

export function showLongPressMessageActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(11981, dependencyMap.paths), "MessageLongPressActionSheet", arg0);
}
