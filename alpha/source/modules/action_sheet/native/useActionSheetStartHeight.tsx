// Module ID: 11415
// Function ID: 11416
// Name: useActionSheetStartHeight
// Dependencies: [7721, 1502, 2]
// Exports: default

// Module 11415 (useActionSheetStartHeight)
import useWindowDimensionsDefault from "useWindowDimensions" /* 1502 */;
import ActionSheetConstants from "ActionSheetConstants" /* 7721 */;
import size from "module_2" /* 2 */;

let closure_2 = ActionSheetConstants.ACTION_SHEET_START_HEIGHT_RATIO;
const result = size.fileFinishedImporting("modules/action_sheet/native/useActionSheetStartHeight.tsx");

export default function useActionSheetHeight() {
  return useWindowDimensionsDefault().height * closure_2;
};
