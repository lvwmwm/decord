// Module ID: 11087
// Function ID: 11088
// Name: applicationWidgetSurfaces
// Dependencies: [11088, 11089, 2]
// Exports: hasApplicationWidgetCard

// Module 11087 (applicationWidgetSurfaces)
import ApplicationWidgetConfigSurface from "ApplicationWidgetConfigSurface" /* 11088 */;
import _mod11089 from "module_11089" /* 11089 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/user_profile/applicationWidgetSurfaces.tsx");

export const hasConjureLayout = _mod11089.hasConjureLayout;
export const isConjureContent = _mod11089.isConjureBottomLayout;
export function hasApplicationWidgetCard(data) {
  let hasConjureLayoutResult = null != data[ApplicationWidgetConfigSurface.ApplicationWidgetConfigSurface.WIDGET_TOP] && null != data[ApplicationWidgetConfigSurface.ApplicationWidgetConfigSurface.WIDGET_BOTTOM];
  if (!hasConjureLayoutResult) {
    const tmpResult = _mod11089;
    hasConjureLayoutResult = tmpResult.hasConjureLayout(data);
  }
  return hasConjureLayoutResult;
}
