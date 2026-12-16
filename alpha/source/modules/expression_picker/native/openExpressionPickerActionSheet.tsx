// Module ID: 11179
// Function ID: 11180
// Name: openExpressionPickerActionSheet
// Dependencies: [5740, 11180, 2126, 2]
// Exports: openExpressionPickerActionSheet

// Module 11179 (openExpressionPickerActionSheet)
import asyncRequire from "asyncRequire" /* 2126 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5740 */;
import size from "module_2" /* 2 */;

const ExpressionPickerActionSheet = "ExpressionPickerActionSheet";
const result = size.fileFinishedImporting("modules/expression_picker/native/openExpressionPickerActionSheet.tsx");

export const EXPRESSION_PICKER_ACTION_SHEET_KEY = "ExpressionPickerActionSheet";
export function openExpressionPickerActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(11180, dependencyMap.paths), ExpressionPickerActionSheet, arg0);
}
