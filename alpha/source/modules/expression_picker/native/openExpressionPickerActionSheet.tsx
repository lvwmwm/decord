// Module ID: 11032
// Function ID: 11033
// Name: openExpressionPickerActionSheet
// Dependencies: [5634, 11033, 2125, 2]
// Exports: openExpressionPickerActionSheet

// Module 11032 (openExpressionPickerActionSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5634 */;
import size from "module_2" /* 2 */;

const ExpressionPickerActionSheet = "ExpressionPickerActionSheet";
const result = size.fileFinishedImporting("modules/expression_picker/native/openExpressionPickerActionSheet.tsx");

export const EXPRESSION_PICKER_ACTION_SHEET_KEY = "ExpressionPickerActionSheet";
export function openExpressionPickerActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(11033, dependencyMap.paths), ExpressionPickerActionSheet, arg0);
}
