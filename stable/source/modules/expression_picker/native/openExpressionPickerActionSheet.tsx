// Module ID: 11100
// Function ID: 11101
// Name: openExpressionPickerActionSheet
// Dependencies: [5671, 11101, 2125, 2]
// Exports: openExpressionPickerActionSheet

// Module 11100 (openExpressionPickerActionSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
import size from "module_2" /* 2 */;

const ExpressionPickerActionSheet = "ExpressionPickerActionSheet";
const result = size.fileFinishedImporting("modules/expression_picker/native/openExpressionPickerActionSheet.tsx");

export const EXPRESSION_PICKER_ACTION_SHEET_KEY = "ExpressionPickerActionSheet";
export function openExpressionPickerActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(11101, dependencyMap.paths), ExpressionPickerActionSheet, arg0);
}
