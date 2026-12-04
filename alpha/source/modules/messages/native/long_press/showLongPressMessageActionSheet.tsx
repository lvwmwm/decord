// Module ID: 11881
// Function ID: 11882
// Name: showLongPressMessageActionSheet
// Dependencies: [5645, 11882, 2124, 2]
// Exports: showLongPressMessageActionSheet

// Module 11881 (showLongPressMessageActionSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5645 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/messages/native/long_press/showLongPressMessageActionSheet.tsx");

export function showLongPressMessageActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(11882, dependencyMap.paths), "MessageLongPressActionSheet", arg0);
}
