// Module ID: 11069
// Function ID: 11070
// Name: openExpressionPickerActionSheet
// Dependencies: [5668, 11070, 2125, 2]
// Exports: openExpressionPickerActionSheet

// Module 11069 (openExpressionPickerActionSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5668 */;
import size from "module_2" /* 2 */;

const ExpressionPickerActionSheet = "ExpressionPickerActionSheet";
const result = size.fileFinishedImporting("modules/expression_picker/native/openExpressionPickerActionSheet.tsx");

export const EXPRESSION_PICKER_ACTION_SHEET_KEY = "ExpressionPickerActionSheet";
export function openExpressionPickerActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(11070, dependencyMap.paths), ExpressionPickerActionSheet, arg0);
}
