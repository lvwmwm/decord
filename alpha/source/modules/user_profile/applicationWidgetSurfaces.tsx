// Module ID: 11084
// Function ID: 11085
// Name: applicationWidgetSurfaces
// Dependencies: [11085, 11086, 2]
// Exports: hasApplicationWidgetCard

// Module 11084 (applicationWidgetSurfaces)
import ApplicationWidgetConfigSurface from "ApplicationWidgetConfigSurface" /* 11085 */;
import _mod11086 from "module_11086" /* 11086 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/user_profile/applicationWidgetSurfaces.tsx");

export const hasConjureLayout = _mod11086.hasConjureLayout;
export const isConjureContent = _mod11086.isConjureBottomLayout;
export function hasApplicationWidgetCard(data) {
  let hasConjureLayoutResult = null != data[ApplicationWidgetConfigSurface.ApplicationWidgetConfigSurface.WIDGET_TOP] && null != data[ApplicationWidgetConfigSurface.ApplicationWidgetConfigSurface.WIDGET_BOTTOM];
  if (!hasConjureLayoutResult) {
    const tmpResult = _mod11086;
    hasConjureLayoutResult = tmpResult.hasConjureLayout(data);
  }
  return hasConjureLayoutResult;
}
