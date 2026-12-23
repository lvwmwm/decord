// Module ID: 11532
// Function ID: 11533
// Name: openExpressionPickerActionSheet
// Dependencies: [5832, 11533, 2128, 2]
// Exports: openExpressionPickerActionSheet

// Module 11532 (openExpressionPickerActionSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5832 */;
import size from "module_2" /* 2 */;

const ExpressionPickerActionSheet = "ExpressionPickerActionSheet";
const result = size.fileFinishedImporting("modules/expression_picker/native/openExpressionPickerActionSheet.tsx");

export const EXPRESSION_PICKER_ACTION_SHEET_KEY = "ExpressionPickerActionSheet";
export function openExpressionPickerActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(11533, dependencyMap.paths), ExpressionPickerActionSheet, arg0);
}
