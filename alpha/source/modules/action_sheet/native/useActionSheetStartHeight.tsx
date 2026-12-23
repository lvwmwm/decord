// Module ID: 11531
// Function ID: 11532
// Name: useActionSheetStartHeight
// Dependencies: [7819, 1503, 2]
// Exports: default

// Module 11531 (useActionSheetStartHeight)
import useWindowDimensionsDefault from "useWindowDimensions" /* 1503 */;
import ActionSheetConstants from "ActionSheetConstants" /* 7819 */;
import size from "module_2" /* 2 */;

let closure_2 = ActionSheetConstants.ACTION_SHEET_START_HEIGHT_RATIO;
const result = size.fileFinishedImporting("modules/action_sheet/native/useActionSheetStartHeight.tsx");

export default function useActionSheetHeight() {
  return useWindowDimensionsDefault().height * closure_2;
};
