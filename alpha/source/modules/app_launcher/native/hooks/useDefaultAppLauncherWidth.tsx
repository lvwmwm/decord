// Module ID: 11963
// Function ID: 11964
// Name: useDefaultAppLauncherWidth
// Dependencies: [7556, 1498, 11962, 2]
// Exports: useDefaultAppLauncherWidth

// Module 11963 (useDefaultAppLauncherWidth)
import useWindowDimensionsDefault from "useWindowDimensions" /* 1498 */;
import ActionSheetConstants from "ActionSheetConstants" /* 7556 */;
import AppLauncherTypes from "AppLauncherTypes" /* 11962 */;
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
