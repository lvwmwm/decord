// Module ID: 10858
// Function ID: 10859
// Name: openExpressionPickerActionSheet
// Dependencies: [5315, 10859, 2121, 2]
// Exports: openExpressionPickerActionSheet

// Module 10858 (openExpressionPickerActionSheet)
import asyncRequire from "asyncRequire" /* 2121 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5315 */;
import size from "module_2" /* 2 */;

const ExpressionPickerActionSheet = "ExpressionPickerActionSheet";
const result = size.fileFinishedImporting("modules/expression_picker/native/openExpressionPickerActionSheet.tsx");

export const EXPRESSION_PICKER_ACTION_SHEET_KEY = "ExpressionPickerActionSheet";
export function openExpressionPickerActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(10859, dependencyMap.paths), ExpressionPickerActionSheet, arg0);
}
