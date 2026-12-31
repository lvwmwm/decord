// Module ID: 11722
// Function ID: 11723
// Name: openExpressionPickerActionSheet
// Dependencies: [5835, 11723, 2128, 2]
// Exports: openExpressionPickerActionSheet

// Module 11722 (openExpressionPickerActionSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import size from "module_2" /* 2 */;

const ExpressionPickerActionSheet = "ExpressionPickerActionSheet";
const result = size.fileFinishedImporting("modules/expression_picker/native/openExpressionPickerActionSheet.tsx");

export const EXPRESSION_PICKER_ACTION_SHEET_KEY = "ExpressionPickerActionSheet";
export function openExpressionPickerActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(11723, dependencyMap.paths), ExpressionPickerActionSheet, arg0);
}
