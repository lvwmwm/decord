// Module ID: 10850
// Function ID: 10851
// Name: openExpressionPickerActionSheet
// Dependencies: [5581, 10851, 2123, 2]
// Exports: openExpressionPickerActionSheet

// Module 10850 (openExpressionPickerActionSheet)
import asyncRequire from "asyncRequire" /* 2123 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5581 */;
import size from "module_2" /* 2 */;

const ExpressionPickerActionSheet = "ExpressionPickerActionSheet";
const result = size.fileFinishedImporting("modules/expression_picker/native/openExpressionPickerActionSheet.tsx");

export const EXPRESSION_PICKER_ACTION_SHEET_KEY = "ExpressionPickerActionSheet";
export function openExpressionPickerActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(10851, dependencyMap.paths), ExpressionPickerActionSheet, arg0);
}
