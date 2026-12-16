// Module ID: 11177
// Function ID: 11178
// Name: openExpressionPickerActionSheet
// Dependencies: [5740, 11178, 2126, 2]
// Exports: openExpressionPickerActionSheet

// Module 11177 (openExpressionPickerActionSheet)
import asyncRequire from "asyncRequire" /* 2126 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5740 */;
import size from "module_2" /* 2 */;

const ExpressionPickerActionSheet = "ExpressionPickerActionSheet";
const result = size.fileFinishedImporting("modules/expression_picker/native/openExpressionPickerActionSheet.tsx");

export const EXPRESSION_PICKER_ACTION_SHEET_KEY = "ExpressionPickerActionSheet";
export function openExpressionPickerActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(11178, dependencyMap.paths), ExpressionPickerActionSheet, arg0);
}
