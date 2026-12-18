// Module ID: 11207
// Function ID: 11208
// Name: useActionSheetStartHeight
// Dependencies: [7749, 1502, 2]
// Exports: default

// Module 11207 (useActionSheetStartHeight)
import useWindowDimensionsDefault from "useWindowDimensions" /* 1502 */;
import ActionSheetConstants from "ActionSheetConstants" /* 7749 */;
import size from "module_2" /* 2 */;

let closure_2 = ActionSheetConstants.ACTION_SHEET_START_HEIGHT_RATIO;
const result = size.fileFinishedImporting("modules/action_sheet/native/useActionSheetStartHeight.tsx");

export default function useActionSheetHeight() {
  return useWindowDimensionsDefault().height * closure_2;
};
