// Module ID: 12586
// Function ID: 12587
// Name: useDefaultAppLauncherWidth
// Dependencies: [7721, 1502, 11086, 2]
// Exports: useDefaultAppLauncherWidth

// Module 12586 (useDefaultAppLauncherWidth)
import useWindowDimensionsDefault from "useWindowDimensions" /* 1502 */;
import ActionSheetConstants from "ActionSheetConstants" /* 7721 */;
import AppLauncherTypes from "AppLauncherTypes" /* 11086 */;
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
