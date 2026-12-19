// Module ID: 11375
// Function ID: 11376
// Name: openExpressionPickerActionSheet
// Dependencies: [5736, 11376, 2127, 2]
// Exports: openExpressionPickerActionSheet

// Module 11375 (openExpressionPickerActionSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5736 */;
import size from "module_2" /* 2 */;

const ExpressionPickerActionSheet = "ExpressionPickerActionSheet";
const result = size.fileFinishedImporting("modules/expression_picker/native/openExpressionPickerActionSheet.tsx");

export const EXPRESSION_PICKER_ACTION_SHEET_KEY = "ExpressionPickerActionSheet";
export function openExpressionPickerActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(11376, dependencyMap.paths), ExpressionPickerActionSheet, arg0);
}
