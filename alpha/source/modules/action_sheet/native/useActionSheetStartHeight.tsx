// Module ID: 11176
// Function ID: 11177
// Name: useActionSheetStartHeight
// Dependencies: [7724, 1501, 2]
// Exports: default

// Module 11176 (useActionSheetStartHeight)
import useWindowDimensionsDefault from "useWindowDimensions" /* 1501 */;
import ActionSheetConstants from "ActionSheetConstants" /* 7724 */;
import size from "module_2" /* 2 */;

let closure_2 = ActionSheetConstants.ACTION_SHEET_START_HEIGHT_RATIO;
const result = size.fileFinishedImporting("modules/action_sheet/native/useActionSheetStartHeight.tsx");

export default function useActionSheetHeight() {
  return useWindowDimensionsDefault().height * closure_2;
};
