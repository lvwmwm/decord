// Module ID: 11189
// Function ID: 11190
// Name: openExpressionPickerActionSheet
// Dependencies: [5755, 11190, 2127, 2]
// Exports: openExpressionPickerActionSheet

// Module 11189 (openExpressionPickerActionSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5755 */;
import size from "module_2" /* 2 */;

const ExpressionPickerActionSheet = "ExpressionPickerActionSheet";
const result = size.fileFinishedImporting("modules/expression_picker/native/openExpressionPickerActionSheet.tsx");

export const EXPRESSION_PICKER_ACTION_SHEET_KEY = "ExpressionPickerActionSheet";
export function openExpressionPickerActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(11190, dependencyMap.paths), ExpressionPickerActionSheet, arg0);
}
