// Module ID: 10916
// Function ID: 10917
// Name: openExpressionPickerActionSheet
// Dependencies: [5645, 10917, 2124, 2]
// Exports: openExpressionPickerActionSheet

// Module 10916 (openExpressionPickerActionSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5645 */;
import size from "module_2" /* 2 */;

const ExpressionPickerActionSheet = "ExpressionPickerActionSheet";
const result = size.fileFinishedImporting("modules/expression_picker/native/openExpressionPickerActionSheet.tsx");

export const EXPRESSION_PICKER_ACTION_SHEET_KEY = "ExpressionPickerActionSheet";
export function openExpressionPickerActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(10917, dependencyMap.paths), ExpressionPickerActionSheet, arg0);
}
