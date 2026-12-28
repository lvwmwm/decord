// Module ID: 11088
// Function ID: 11089
// Name: applicationWidgetSurfaces
// Dependencies: [11089, 11090, 2]
// Exports: hasApplicationWidgetCard

// Module 11088 (applicationWidgetSurfaces)
import ApplicationWidgetConfigSurface from "ApplicationWidgetConfigSurface" /* 11089 */;
import _mod11090 from "module_11090" /* 11090 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/user_profile/applicationWidgetSurfaces.tsx");

export const hasConjureLayout = _mod11090.hasConjureLayout;
export const isConjureContent = _mod11090.isConjureBottomLayout;
export function hasApplicationWidgetCard(data) {
  let hasConjureLayoutResult = null != data[ApplicationWidgetConfigSurface.ApplicationWidgetConfigSurface.WIDGET_TOP] && null != data[ApplicationWidgetConfigSurface.ApplicationWidgetConfigSurface.WIDGET_BOTTOM];
  if (!hasConjureLayoutResult) {
    const tmpResult = _mod11090;
    hasConjureLayoutResult = tmpResult.hasConjureLayout(data);
  }
  return hasConjureLayoutResult;
}
