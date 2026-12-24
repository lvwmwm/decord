// Module ID: 11537
// Function ID: 11538
// Name: openExpressionPickerActionSheet
// Dependencies: [5834, 11538, 2128, 2]
// Exports: openExpressionPickerActionSheet

// Module 11537 (openExpressionPickerActionSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5834 */;
import size from "module_2" /* 2 */;

const ExpressionPickerActionSheet = "ExpressionPickerActionSheet";
const result = size.fileFinishedImporting("modules/expression_picker/native/openExpressionPickerActionSheet.tsx");

export const EXPRESSION_PICKER_ACTION_SHEET_KEY = "ExpressionPickerActionSheet";
export function openExpressionPickerActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(11538, dependencyMap.paths), ExpressionPickerActionSheet, arg0);
}
