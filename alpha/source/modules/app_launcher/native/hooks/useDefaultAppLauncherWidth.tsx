// Module ID: 12701
// Function ID: 12702
// Name: useDefaultAppLauncherWidth
// Dependencies: [7817, 1503, 11200, 2]
// Exports: useDefaultAppLauncherWidth

// Module 12701 (useDefaultAppLauncherWidth)
import useWindowDimensionsDefault from "useWindowDimensions" /* 1503 */;
import ActionSheetConstants from "ActionSheetConstants" /* 7817 */;
import AppLauncherTypes from "AppLauncherTypes" /* 11200 */;
import size from "module_2" /* 2 */;

const ACTION_SHEET_MAX_WIDTH = ActionSheetConstants.ACTION_SHEET_MAX_WIDTH;
const result = size.fileFinishedImporting("modules/app_launcher/native/hooks/useDefaultAppLauncherWidth.tsx");

export function useDefaultAppLauncherWidth(TEXT) {
  const width = useWindowDimensionsDefault().width;
  let bound = width;
  if (TEXT !== AppLauncherTypes.AppLauncherEntrypoint.TEXT) {
    const _Math = Math;
    bound = Math.min(width, ACTION_SHEET_MAX_WIDTH);
  }
  return bound;
}
