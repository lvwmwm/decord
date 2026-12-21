// Module ID: 10968
// Function ID: 10969
// Name: applicationWidgetSurfaces
// Dependencies: [10969, 10970, 2]
// Exports: hasApplicationWidgetCard

// Module 10968 (applicationWidgetSurfaces)
import ApplicationWidgetConfigSurface from "ApplicationWidgetConfigSurface" /* 10969 */;
import _mod10970 from "module_10970" /* 10970 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/user_profile/applicationWidgetSurfaces.tsx");

export const hasConjureLayout = _mod10970.hasConjureLayout;
export const isConjureContent = _mod10970.isConjureBottomLayout;
export function hasApplicationWidgetCard(data) {
  let hasConjureLayoutResult = null != data[ApplicationWidgetConfigSurface.ApplicationWidgetConfigSurface.WIDGET_TOP] && null != data[ApplicationWidgetConfigSurface.ApplicationWidgetConfigSurface.WIDGET_BOTTOM];
  if (!hasConjureLayoutResult) {
    const tmpResult = _mod10970;
    hasConjureLayoutResult = tmpResult.hasConjureLayout(data);
  }
  return hasConjureLayoutResult;
}
