// Module ID: 11100
// Function ID: 11101
// Name: applicationWidgetSurfaces
// Dependencies: [11101, 11102, 2]
// Exports: hasApplicationWidgetCard

// Module 11100 (applicationWidgetSurfaces)
import ApplicationWidgetConfigSurface from "ApplicationWidgetConfigSurface" /* 11101 */;
import _mod11102 from "module_11102" /* 11102 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/user_profile/applicationWidgetSurfaces.tsx");

export const hasConjureLayout = _mod11102.hasConjureLayout;
export const isConjureContent = _mod11102.isConjureBottomLayout;
export function hasApplicationWidgetCard(data) {
  let hasConjureLayoutResult = null != data[ApplicationWidgetConfigSurface.ApplicationWidgetConfigSurface.WIDGET_TOP] && null != data[ApplicationWidgetConfigSurface.ApplicationWidgetConfigSurface.WIDGET_BOTTOM];
  if (!hasConjureLayoutResult) {
    const tmpResult = _mod11102;
    hasConjureLayoutResult = tmpResult.hasConjureLayout(data);
  }
  return hasConjureLayoutResult;
}
