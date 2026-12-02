// Module ID: 12269
// Function ID: 12270
// Name: showLongPressMessageActionSheet
// Dependencies: [5315, 12270, 2121, 2]
// Exports: showLongPressMessageActionSheet

// Module 12269 (showLongPressMessageActionSheet)
import asyncRequire from "asyncRequire" /* 2121 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5315 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/messages/native/long_press/showLongPressMessageActionSheet.tsx");

export function showLongPressMessageActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12270, dependencyMap.paths), "MessageLongPressActionSheet", arg0);
}
