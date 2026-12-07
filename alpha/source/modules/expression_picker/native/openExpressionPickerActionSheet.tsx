// Module ID: 11004
// Function ID: 11005
// Name: openExpressionPickerActionSheet
// Dependencies: [5617, 11005, 2124, 2]
// Exports: openExpressionPickerActionSheet

// Module 11004 (openExpressionPickerActionSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5617 */;
import size from "module_2" /* 2 */;

const ExpressionPickerActionSheet = "ExpressionPickerActionSheet";
const result = size.fileFinishedImporting("modules/expression_picker/native/openExpressionPickerActionSheet.tsx");

export const EXPRESSION_PICKER_ACTION_SHEET_KEY = "ExpressionPickerActionSheet";
export function openExpressionPickerActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(11005, dependencyMap.paths), ExpressionPickerActionSheet, arg0);
}
