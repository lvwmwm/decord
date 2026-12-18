// Module ID: 11210
// Function ID: 11211
// Name: openExpressionPickerActionSheet
// Dependencies: [5764, 11211, 2127, 2]
// Exports: openExpressionPickerActionSheet

// Module 11210 (openExpressionPickerActionSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5764 */;
import size from "module_2" /* 2 */;

const ExpressionPickerActionSheet = "ExpressionPickerActionSheet";
const result = size.fileFinishedImporting("modules/expression_picker/native/openExpressionPickerActionSheet.tsx");

export const EXPRESSION_PICKER_ACTION_SHEET_KEY = "ExpressionPickerActionSheet";
export function openExpressionPickerActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(11211, dependencyMap.paths), ExpressionPickerActionSheet, arg0);
}
