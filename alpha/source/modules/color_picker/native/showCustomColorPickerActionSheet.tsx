// Module ID: 16316
// Function ID: 16317
// Name: showCustomColorPickerActionSheet
// Dependencies: [5645, 16317, 2124, 2]
// Exports: default

// Module 16316 (showCustomColorPickerActionSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5645 */;
import size from "module_2" /* 2 */;

const CustomColorPicker = "CustomColorPicker";
const result = size.fileFinishedImporting("modules/color_picker/native/showCustomColorPickerActionSheet.tsx");

export default function showCustomColorPickerActionSheet(arg0, arg1) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(16317, dependencyMap.paths), CustomColorPicker, arg0, arg1);
};
export const CUSTOM_COLOR_PICKER_KEY = "CustomColorPicker";
