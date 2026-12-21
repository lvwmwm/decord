// Module ID: 11418
// Function ID: 11419
// Name: openExpressionPickerActionSheet
// Dependencies: [5736, 11419, 2127, 2]
// Exports: openExpressionPickerActionSheet

// Module 11418 (openExpressionPickerActionSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5736 */;
import size from "module_2" /* 2 */;

const ExpressionPickerActionSheet = "ExpressionPickerActionSheet";
const result = size.fileFinishedImporting("modules/expression_picker/native/openExpressionPickerActionSheet.tsx");

export const EXPRESSION_PICKER_ACTION_SHEET_KEY = "ExpressionPickerActionSheet";
export function openExpressionPickerActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(11419, dependencyMap.paths), ExpressionPickerActionSheet, arg0);
}
