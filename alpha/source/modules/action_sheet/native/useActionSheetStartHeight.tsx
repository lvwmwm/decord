// Module ID: 10964
// Function ID: 10965
// Name: useActionSheetStartHeight
// Dependencies: [7596, 1499, 2]
// Exports: default

// Module 10964 (useActionSheetStartHeight)
import useWindowDimensionsDefault from "useWindowDimensions" /* 1499 */;
import ActionSheetConstants from "ActionSheetConstants" /* 7596 */;
import size from "module_2" /* 2 */;

let closure_2 = ActionSheetConstants.ACTION_SHEET_START_HEIGHT_RATIO;
const result = size.fileFinishedImporting("modules/action_sheet/native/useActionSheetStartHeight.tsx");

export default function useActionSheetHeight() {
  return useWindowDimensionsDefault().height * closure_2;
};
