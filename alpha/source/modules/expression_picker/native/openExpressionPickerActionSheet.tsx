// Module ID: 10800
// Function ID: 10801
// Name: openExpressionPickerActionSheet
// Dependencies: [5257, 10801, 2120, 2]
// Exports: openExpressionPickerActionSheet

// Module 10800 (openExpressionPickerActionSheet)
import asyncRequire from "asyncRequire" /* 2120 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5257 */;
import size from "module_2" /* 2 */;

const ExpressionPickerActionSheet = "ExpressionPickerActionSheet";
const result = size.fileFinishedImporting("modules/expression_picker/native/openExpressionPickerActionSheet.tsx");

export const EXPRESSION_PICKER_ACTION_SHEET_KEY = "ExpressionPickerActionSheet";
export function openExpressionPickerActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(10801, dependencyMap.paths), ExpressionPickerActionSheet, arg0);
}
