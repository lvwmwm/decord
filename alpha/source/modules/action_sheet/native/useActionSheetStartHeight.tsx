// Module ID: 11529
// Function ID: 11530
// Name: useActionSheetStartHeight
// Dependencies: [7817, 1503, 2]
// Exports: default

// Module 11529 (useActionSheetStartHeight)
import useWindowDimensionsDefault from "useWindowDimensions" /* 1503 */;
import ActionSheetConstants from "ActionSheetConstants" /* 7817 */;
import size from "module_2" /* 2 */;

let closure_2 = ActionSheetConstants.ACTION_SHEET_START_HEIGHT_RATIO;
const result = size.fileFinishedImporting("modules/action_sheet/native/useActionSheetStartHeight.tsx");

export default function useActionSheetHeight() {
  return useWindowDimensionsDefault().height * closure_2;
};
